#!/usr/bin/env python3
"""Simple local server for Knowledge Hub prototype.
Serves static files and provides a tiny JSON API for the email queue.

Usage:
  python server.py
  python server.py --port 4173
"""
from __future__ import annotations

import argparse
import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
QUEUE_FILE = ROOT / "email-queue.json"
SETTINGS_FILE = ROOT / "ai-settings.json"
MAX_ITEMS = 500


def _read_json(path: Path, default):
    try:
        if path.exists():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        pass
    return default


def _write_json(path: Path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def _now():
    return datetime.now(timezone.utc).isoformat()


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
            items = _read_json(QUEUE_FILE, [])
            if not isinstance(items, list):
                items = []
            return self._send_json(200, {"ok": True, "items": items})
        if parsed.path == "/api/ai-settings":
            settings = _read_json(SETTINGS_FILE, {"provider": "deterministic", "hfModel": "", "hfToken": ""})
            return self._send_json(200, {"ok": True, "settings": settings})
        if parsed.path == "/api/health":
            return self._send_json(200, {"ok": True, "time": _now()})
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            payload = self._read_body() or {}
        except Exception as e:
            return self._send_json(400, {"ok": False, "error": f"Invalid JSON: {e}"})

        if parsed.path == "/api/email-queue":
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
            _write_json(QUEUE_FILE, items)
            return self._send_json(200, {"ok": True, "added": added, "items": items})

        if parsed.path == "/api/email-queue/replace":
            items = payload.get("items", [])
            if not isinstance(items, list):
                return self._send_json(400, {"ok": False, "error": "items must be a list"})
            _write_json(QUEUE_FILE, items[:MAX_ITEMS])
            return self._send_json(200, {"ok": True, "items": items[:MAX_ITEMS]})

        if parsed.path == "/api/ai-settings":
            settings = payload.get("settings") or payload
            if not isinstance(settings, dict):
                return self._send_json(400, {"ok": False, "error": "settings must be an object"})
            allowed = {"provider": str(settings.get("provider") or "deterministic"), "hfModel": str(settings.get("hfModel") or ""), "hfToken": str(settings.get("hfToken") or "")}
            _write_json(SETTINGS_FILE, allowed)
            return self._send_json(200, {"ok": True, "settings": allowed})

        return self._send_json(404, {"ok": False, "error": "Not found"})

    def log_message(self, fmt, *args):
        # quieter
        pass


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "4173")))
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"Knowledge Hub server running at http://localhost:{args.port}")
    print(f"Email queue API: http://localhost:{args.port}/api/email-queue")
    print(f"Queue file: {QUEUE_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
