#!/usr/bin/env python3
"""Gmail -> Knowledge Hub email queue connector (free, local).

What it does:
- Connects to Gmail via IMAP (App Password)
- Reads new emails from INBOX (or a label)
- Extracts text from common attachments (txt, pdf)
- Pushes them into the local Knowledge Hub queue API
"""
from __future__ import annotations

import email
import imaplib
import json
import time
from email.header import decode_header, make_header
from pathlib import Path
from urllib import request

ROOT = Path(__file__).resolve().parent
CONFIG_FILE = ROOT / "gmail-connector-config.json"
STATE_FILE = ROOT / "gmail-connector-state.json"


def load_json(path: Path, default):
    try:
        if path.exists():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        pass
    return default


def save_json(path: Path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def decode_mime(value):
    if not value:
        return ""
    try:
        return str(make_header(decode_header(value)))
    except Exception:
        return str(value)


def extract_attachments_text(msg: email.message.Message):
    texts = []
    attachments = []
    for part in msg.walk():
        if part.is_multipart():
            continue
        disp = str(part.get("Content-Disposition") or "")
        filename = part.get_filename()
        filename = decode_mime(filename) if filename else ""
        if "attachment" in disp.lower() or (filename and part.get_content_maintype() != "text"):
            ctype = part.get_content_type()
            try:
                payload = part.get_payload(decode=True) or b""
            except Exception:
                payload = b""
            size = len(payload)
            att = {"name": filename or "(unnamed)", "type": ctype, "size": size}
            attachments.append(att)
            if filename.lower().endswith(".txt"):
                try:
                    texts.append(f"[Attachment: {filename}]\n{payload.decode('utf-8', errors='replace')[:8000]}")
                except Exception:
                    pass
            elif filename.lower().endswith(".pdf"):
                try:
                    import io
                    try:
                        from pypdf import PdfReader
                    except Exception:
                        PdfReader = None
                    if PdfReader:
                        reader = PdfReader(io.BytesIO(payload))
                        parts = []
                        for i, page in enumerate(reader.pages[:10]):
                            parts.append(page.extract_text() or "")
                        texts.append(f"[Attachment PDF: {filename}]\n" + "\n".join(parts)[:12000])
                except Exception as e:
                    texts.append(f"[Attachment PDF: {filename} could not be parsed: {e}]")
    return attachments, "\n\n".join(texts)


def get_body(msg: email.message.Message) -> str:
    body = ""
    if msg.is_multipart():
        for part in msg.walk():
            ctype = part.get_content_type()
            disp = str(part.get("Content-Disposition") or "")
            if ctype == "text/plain" and "attachment" not in disp.lower():
                try:
                    body = part.get_payload(decode=True).decode(part.get_content_charset() or "utf-8", errors="replace")
                    break
                except Exception:
                    pass
        if not body:
            for part in msg.walk():
                if part.get_content_type() == "text/html":
                    try:
                        body = part.get_payload(decode=True).decode(part.get_content_charset() or "utf-8", errors="replace")
                        break
                    except Exception:
                        pass
    else:
        try:
            body = msg.get_payload(decode=True).decode(msg.get_content_charset() or "utf-8", errors="replace")
        except Exception:
            body = str(msg.get_payload() or "")
    attachments, att_text = extract_attachments_text(msg)
    if att_text:
        body = body.strip() + "\n\n--- Extracted from attachments ---\n" + att_text
    return body.strip()[:20000], attachments


def post_to_queue(api_url: str, item: dict):
    data = json.dumps({"item": item}, ensure_ascii=False).encode("utf-8")
    req = request.Request(api_url, data=data, headers={"Content-Type": "application/json"}, method="POST")
    with request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace"))


def main():
    config = load_json(CONFIG_FILE, {})
    gmail_user = str(config.get("gmail_user") or "").strip()
    gmail_app_password = str(config.get("gmail_app_password") or "").strip()
    mailbox = str(config.get("mailbox") or "INBOX").strip()
    search_query = str(config.get("search_query") or "UNSEEN").strip()
    api_url = str(config.get("queue_api_url") or "http://localhost:4173/api/email-queue").strip()
    poll_seconds = int(config.get("poll_seconds") or 30)
    mark_seen = bool(config.get("mark_seen", True))

    if not gmail_user or not gmail_app_password or "PUT_" in gmail_app_password:
        print("Missing config. Copy gmail-connector-config.example.json to gmail-connector-config.json and fill gmail_user + gmail_app_password.")
        raise SystemExit(1)

    state = load_json(STATE_FILE, {"processed_uids": []})
    processed = set(str(x) for x in (state.get("processed_uids") or []))

    print(f"Connecting to Gmail as {gmail_user}...")
    print(f"Mailbox: {mailbox} | Search: {search_query} | API: {api_url}")
    print("Press Ctrl+C to stop.")

    while True:
        try:
            imap = imaplib.IMAP4_SSL("imap.gmail.com")
            imap.login(gmail_user, gmail_app_password)
            imap.select(mailbox)

            typ, data = imap.search(None, search_query)
            if typ == "OK":
                ids = data[0].split() if data and data[0] else []
                for msg_id in ids[-50:]:
                    uid = msg_id.decode("utf-8", errors="ignore")
                    if uid in processed:
                        continue
                    typ2, msg_data = imap.fetch(msg_id, "(RFC822)")
                    if typ2 != "OK" or not msg_data or not msg_data[0]:
                        continue
                    raw = msg_data[0][1]
                    msg = email.message_from_bytes(raw)
                    body, attachments = get_body(msg)
                    item = {
                        "messageId": str(msg.get("Message-ID") or f"gmail-{uid}"),
                        "threadId": str(msg.get("References") or msg.get("Message-ID") or f"gmail-{uid}"),
                        "from": decode_mime(msg.get("From")),
                        "to": decode_mime(msg.get("To")),
                        "cc": decode_mime(msg.get("Cc")),
                        "subject": decode_mime(msg.get("Subject")),
                        "body": body,
                        "attachments": attachments,
                        "receivedAt": str(msg.get("Date") or ""),
                        "source": "Gmail IMAP",
                        "status": "Queued",
                    }
                    result = post_to_queue(api_url, item)
                    print(f"Pushed {item.get('subject', '')[:60]} -> {result}")
                    processed.add(uid)
                    if mark_seen:
                        try:
                            imap.store(msg_id, '+FLAGS', '\\Seen')
                        except Exception:
                            pass
            imap.logout()
            state["processed_uids"] = list(processed)[-2000:]
            save_json(STATE_FILE, state)
        except KeyboardInterrupt:
            print("Stopped.")
            break
        except Exception as e:
            print(f"Connector error: {e}")
        time.sleep(poll_seconds)


if __name__ == "__main__":
    main()
