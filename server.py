#!/usr/bin/env python3
"""Simple local/Render server for Knowledge Hub prototype.
Serves static files, the prototype JSON API, and a local-only Ollama proxy.
"""
from __future__ import annotations

import argparse
import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import urllib.error
import urllib.request
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
QUEUE_FILE = ROOT / "email-queue.json"
SETTINGS_FILE = ROOT / "ai-settings.json"
MAX_ITEMS = 500
DATABASE_URL = os.environ.get("DATABASE_URL")
# Local AI stays on this machine. Change OLLAMA_HOST only if Ollama runs elsewhere
# on your own network; nothing is sent to a third-party service by this proxy.
OLLAMA_HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434").rstrip("/")
OLLAMA_MODEL = os.environ.get("OLLAMA_MODEL", "qwen2.5:7b-instruct")


def _now():
    return datetime.now(timezone.utc).isoformat()


def _db_connect():
    if not DATABASE_URL:
        return None
    try:
        import psycopg2
        conn = psycopg2.connect(DATABASE_URL)
        return conn
    except Exception as e:
        print(f"DB connect error: {e}")
        return None


def _db_init(conn):
    try:
        cur = conn.cursor()
        cur.execute("CREATE TABLE IF NOT EXISTS kh_email_queue (id SERIAL PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())")
        cur.execute("CREATE TABLE IF NOT EXISTS kh_ai_settings (id INTEGER PRIMARY KEY DEFAULT 1, data JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW())")
        conn.commit()
        cur.close()
    except Exception as e:
        print(f"DB init error: {e}")
        try:
            conn.rollback()
        except Exception:
            pass


def _load_queue_db(conn):
    try:
        cur = conn.cursor()
        cur.execute("SELECT data FROM kh_email_queue ORDER BY id DESC LIMIT %s", (MAX_ITEMS,))
        rows = cur.fetchall()
        cur.close()
        items = [r[0] for r in rows if r and r[0]]
        return items
    except Exception as e:
        print(f"load queue db error: {e}")
        return []


def _save_queue_db(conn, items):
    try:
        cur = conn.cursor()
        cur.execute("DELETE FROM kh_email_queue")
        for item in items[:MAX_ITEMS]:
            cur.execute("INSERT INTO kh_email_queue (data) VALUES (%s)", (json.dumps(item),))
        conn.commit()
        cur.close()
        return True
    except Exception as e:
        print(f"save queue db error: {e}")
        try:
            conn.rollback()
        except Exception:
            pass
        return False


def _load_settings_db(conn):
    try:
        cur = conn.cursor()
        cur.execute("SELECT data FROM kh_ai_settings WHERE id=1")
        row = cur.fetchone()
        cur.close()
        if row and row[0]:
            return row[0]
    except Exception as e:
        print(f"load settings db error: {e}")
    return {"provider": "deterministic", "hfModel": "", "hfToken": ""}


def _save_settings_db(conn, settings):
    try:
        cur = conn.cursor()
        cur.execute("INSERT INTO kh_ai_settings (id, data, updated_at) VALUES (1, %s, NOW()) ON CONFLICT (id) DO UPDATE SET data=EXCLUDED.data, updated_at=NOW()", (json.dumps(settings),))
        conn.commit()
        cur.close()
        return True
    except Exception as e:
        print(f"save settings db error: {e}")
        try:
            conn.rollback()
        except Exception:
            pass
        return False


def _read_json(path: Path, default):
    try:
        if path.exists():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        pass
    return default


def _write_json(path: Path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def _ollama_error(err):
    """Turn urllib errors into a short, useful local message."""
    if isinstance(err, urllib.error.HTTPError):
        try:
            body = err.read().decode("utf-8", "replace").strip()
        except Exception:
            body = ""
        return f"Ollama returned HTTP {err.code}: {body[:240]}" if body else f"Ollama returned HTTP {err.code}"
    if isinstance(err, urllib.error.URLError):
        reason = getattr(err, "reason", err)
        return f"Cannot reach Ollama at {OLLAMA_HOST}: {reason}. Start it with 'ollama serve'."
    return f"Ollama error: {err}"


def _ollama_request(path, payload=None, timeout=180):
    data = None
    headers = {"Accept": "application/json"}
    if payload is not None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(OLLAMA_HOST + path, data=data, headers=headers, method="POST" if data is not None else "GET")
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8", "replace"))


def _ollama_models():
    result = _ollama_request("/api/tags", timeout=4)
    models = []
    for item in (result.get("models") or []) if isinstance(result, dict) else []:
        if not isinstance(item, dict):
            continue
        name = str(item.get("name") or item.get("model") or "").strip()
        if name:
            models.append({
                "name": name,
                "size": item.get("size", 0),
                "family": ((item.get("details") or {}).get("family") if isinstance(item.get("details"), dict) else ""),
            })
    return models


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _send_json(self, status: int, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_body(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        raw = self.rfile.read(length) if length > 0 else b""
        if not raw:
            return None
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/email-queue":
            conn = _db_connect()
            if conn:
                _db_init(conn)
                items = _load_queue_db(conn)
                try:
                    conn.close()
                except Exception:
                    pass
            else:
                items = _read_json(QUEUE_FILE, [])
                if not isinstance(items, list):
                    items = []
            return self._send_json(200, {"ok": True, "items": items})
        if parsed.path == "/api/ai-settings":
            conn = _db_connect()
            if conn:
                _db_init(conn)
                settings = _load_settings_db(conn)
                try:
                    conn.close()
                except Exception:
                    pass
            else:
                settings = _read_json(SETTINGS_FILE, {"provider": "deterministic", "hfModel": "", "hfToken": ""})
            return self._send_json(200, {"ok": True, "settings": settings})
        if parsed.path in ("/api/ollama/status", "/api/ollama/models"):
            try:
                models = _ollama_models()
                running = True
                error = ""
            except Exception as e:
                models = []
                running = False
                error = _ollama_error(e)
            if parsed.path == "/api/ollama/models":
                return self._send_json(200, {"ok": True, "running": running, "models": models, "error": error})
            return self._send_json(200, {
                "ok": True,
                "running": running,
                "host": OLLAMA_HOST,
                "defaultModel": OLLAMA_MODEL,
                "models": [m["name"] for m in models],
                "error": error,
            })
        if parsed.path == "/api/health":
            try:
                ollama_running = bool(_ollama_models())
            except Exception:
                ollama_running = False
            return self._send_json(200, {"ok": True, "time": _now(), "db": bool(DATABASE_URL), "ollama": ollama_running})
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            payload = self._read_body() or {}
        except Exception as e:
            return self._send_json(400, {"ok": False, "error": f"Invalid JSON: {e}"})

        if parsed.path == "/api/email-queue":
            conn = _db_connect()
            if conn:
                _db_init(conn)
                items = _load_queue_db(conn)
            else:
                items = _read_json(QUEUE_FILE, [])
                if not isinstance(items, list):
                    items = []
            incoming = payload.get("items") if isinstance(payload.get("items"), list) else [payload.get("item") or payload]
            added = 0
            for item in incoming:
                if not isinstance(item, dict):
                    continue
                msg_id = str(item.get("messageId") or "").strip()
                if msg_id and any(str(x.get("messageId") or "") == msg_id for x in items):
                    continue
                if not item.get("id"):
                    n = 1
                    for x in items:
                        try:
                            n = max(n, int(str(x.get("id", "")).replace("EM-", "")) + 1)
                        except Exception:
                            pass
                    item["id"] = f"EM-{n:04d}"
                item.setdefault("receivedAt", _now())
                item.setdefault("status", "Queued")
                item.setdefault("source", "API")
                items.insert(0, item)
                added += 1
            items = items[:MAX_ITEMS]
            if conn:
                ok = _save_queue_db(conn, items)
                try:
                    conn.close()
                except Exception:
                    pass
                if not ok:
                    return self._send_json(500, {"ok": False, "error": "DB save failed"})
            else:
                _write_json(QUEUE_FILE, items)
            return self._send_json(200, {"ok": True, "added": added, "items": items})

        if parsed.path == "/api/email-queue/replace":
            items = payload.get("items", [])
            if not isinstance(items, list):
                return self._send_json(400, {"ok": False, "error": "items must be a list"})
            conn = _db_connect()
            if conn:
                _db_init(conn)
                ok = _save_queue_db(conn, items[:MAX_ITEMS])
                try:
                    conn.close()
                except Exception:
                    pass
                if not ok:
                    return self._send_json(500, {"ok": False, "error": "DB save failed"})
            else:
                _write_json(QUEUE_FILE, items[:MAX_ITEMS])
            return self._send_json(200, {"ok": True, "items": items[:MAX_ITEMS]})

        if parsed.path == "/api/ai-settings":
            settings = payload.get("settings") or payload
            if not isinstance(settings, dict):
                return self._send_json(400, {"ok": False, "error": "settings must be an object"})
            allowed = {"provider": str(settings.get("provider") or "deterministic"), "hfModel": str(settings.get("hfModel") or ""), "hfToken": str(settings.get("hfToken") or "")}
            conn = _db_connect()
            if conn:
                _db_init(conn)
                ok = _save_settings_db(conn, allowed)
                try:
                    conn.close()
                except Exception:
                    pass
                if not ok:
                    return self._send_json(500, {"ok": False, "error": "DB save failed"})
            else:
                _write_json(SETTINGS_FILE, allowed)
            return self._send_json(200, {"ok": True, "settings": allowed})

        if parsed.path == "/api/ollama/chat":
            model = str(payload.get("model") or OLLAMA_MODEL).strip()[:120]
            raw_messages = payload.get("messages")
            if not isinstance(raw_messages, list) or not raw_messages:
                return self._send_json(400, {"ok": False, "error": "messages must be a non-empty list"})
            messages = []
            for item in raw_messages[:24]:
                if not isinstance(item, dict):
                    continue
                role = str(item.get("role") or "").strip()
                content = str(item.get("content") or "")
                if role in ("system", "user", "assistant") and content.strip():
                    messages.append({"role": role, "content": content[:16000]})
            if not messages:
                return self._send_json(400, {"ok": False, "error": "no usable messages supplied"})
            try:
                temperature = float(payload.get("temperature", 0.2))
            except (TypeError, ValueError):
                temperature = 0.2
            temperature = max(0.0, min(1.0, temperature))
            body = {"model": model, "messages": messages, "stream": False, "options": {"temperature": temperature}}
            try:
                result = _ollama_request("/api/chat", body, timeout=180)
            except Exception as e:
                return self._send_json(502, {"ok": False, "error": _ollama_error(e)})
            if not isinstance(result, dict) or result.get("error"):
                return self._send_json(502, {"ok": False, "error": str((result or {}).get("error") or "Unexpected Ollama response")})
            message = result.get("message") if isinstance(result.get("message"), dict) else {}
            return self._send_json(200, {
                "ok": True,
                "model": result.get("model") or model,
                "message": {"role": message.get("role") or "assistant", "content": message.get("content") or ""},
                "done": bool(result.get("done")),
            })

        return self._send_json(404, {"ok": False, "error": "Not found"})

    def log_message(self, fmt, *args):
        pass


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "4173")))
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"Knowledge Hub server running at http://0.0.0.0:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
