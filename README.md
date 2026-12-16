# Knowledge Hub Prototype — Blue Wave

A shareable, browser-local Knowledge Hub prototype. It covers the Agent workspace, search, card creation/update workflows, Manager intake and review, published knowledge, and the Knowledge Tree.

## Quick start (local)

Requirements: Python 3.9+ and, for the optional AI Assistant, [Ollama](https://ollama.com/) with a local model.

### Windows

Double-click `serve.bat`, then open <http://localhost:4173/>.

### macOS / Linux

```bash
python3 server.py --host 0.0.0.0 --port 4173
```

Then open <http://localhost:4173/>.

`serve.bat` starts `python server.py`, not `python -m http.server`, because the local AI Assistant needs the `/api/ollama/*` proxy endpoints.

## Local AI Assistant

In **Agent View**, click **🤖 AI Assistant**. It runs through the local server to Ollama on the same PC, with no API key or third-party AI service. It can find approved cards, say when no card exists, and prepare a new-card draft with text, a table, or process steps for human review. Manager approval still governs publication.

See [`OLLAMA-SETUP.md`](OLLAMA-SETUP.md) for installation, model pull, privacy details, and troubleshooting.

## What is included

- Deterministic keyword/card search shared across the Agent and Manager views.
- Stage-1 batch Agent drafting: evidence grouping, title/keywords/location, related-card matches, text/table/process-flow builders, review, save/resume, and privacy-confirmed submission.
- Manager Intake, Draft Queue, Pending Requests, Published lifecycle, and Knowledge Tree.
- Operation Alerts that stay out of the main workspace flow.
- Responsive desktop/mobile layout.
- Local-only Ollama proxy: `/api/ollama/status`, `/api/ollama/models`, `/api/ollama/chat`.

## Important boundaries

This is a prototype, not a production system. It has no real authentication, server-side permissions, DLP, malware scanning, retention, audit infrastructure, or multi-user transactional storage. Data is browser/server-local unless you deliberately deploy or share it. Cloud deployments such as Render cannot reach Ollama running on your personal PC.

## Useful files

| File | Purpose |
|---|---|
| `index.html` | App shell and all view panels |
| `app.js` | Main application, Agent workflow, search UI, AI chat and draft actions |
| `styles.css` | Blue Wave theme and responsive layout |
| `knowledge-search.js` | Deterministic search core |
| `hierarchy-manager.js` | Manager Knowledge Tree state and change queue |
| `server.py` | Static server, prototype JSON API, local Ollama proxy |
| `serve.bat` | Windows launcher |
| `OLLAMA-SETUP.md` | Local AI setup and privacy notes |
