# Local AI setup (Ollama)

The Knowledge Hub prototype includes an **Agent-view AI Assistant** that runs entirely on your computer with [Ollama](https://ollama.com/). It can:

- find an approved card from keywords and explain the best match;
- say clearly when no suitable card exists;
- prepare a new-card draft with a suggested title, keywords, location, summary, text, table, or process steps;
- open an existing approved card from the chat;
- apply a suggested draft into the Agent workflow for review.

AI suggestions are **not published automatically**. The Agent reviews the draft, submits it, and the Manager still approves it before it becomes approved knowledge.

## 1. Install Ollama

Download and install Ollama for your OS from <https://ollama.com/download>.

Verify it works:

```bash
ollama --version
```

The Ollama desktop app usually starts the local service automatically. If it does not, run:

```bash
ollama serve
```

Ollama listens on `http://localhost:11434` by default.

## 2. Pull a local model

The default model used by this prototype is `qwen2.5:7b-instruct` (about 4.7 GB). With Ollama running, open a terminal and run:

```bash
ollama pull qwen2.5:7b-instruct
```

Optional second model already available on the original demo PC:

```bash
ollama pull gemma4:latest
```

You can choose between installed models inside the AI Assistant panel. The first reply can take a few seconds while the model loads.

## 3. Start Knowledge Hub through the local server

The AI assistant needs the Knowledge Hub server, not a plain static file server. The supplied `serve.bat` now does this on Windows.

### Windows

Double-click `serve.bat`, or run:

```bat
python server.py --host 0.0.0.0 --port 4173
```

### macOS / Linux

```bash
python3 server.py --host 0.0.0.0 --port 4173
```

Then open:

- On the same PC: <http://localhost:4173/>
- From another device on the same network: `http://<this-pc-ip>:4173/`

`python -m http.server 4173` will serve the page, but **the AI Assistant will not work** because it cannot proxy `/api/ollama/*` requests.

## 4. Use the AI Assistant

1. Stay in **Agent Page / Agent View** (the assistant button is hidden in Manager View).
2. Click **🤖 AI Assistant** in the header.
3. Wait for the status dot to turn green: `Ollama ready · N local models`.
4. Ask by keyword, for example:
   - `Find a card for Cigna UAE reimbursement`
   - `I need a new card for handling regional escalation. Suggest a title, keywords, location and a process flow.`
   - `Make a table of document requirements for a refund request.`
5. Use the buttons under a reply to:
   - **Open** an existing card reference;
   - **Create new card draft** to prepare a reviewable Agent draft;
   - **Use text / Use table / Use steps** to apply only that part to an open draft.
6. Review the prefilled draft, complete the workflow, and submit it. Manager approval is still required.

The microphone button uses browser speech recognition. Chrome or Edge works best, and the browser will ask for microphone permission.

## Privacy and sharing

- Prompts and approved-card context are sent from the browser to `server.py` on this machine, then from `server.py` only to Ollama at `127.0.0.1:11434` (or the explicit `OLLAMA_HOST` you set).
- No paid API key and no third-party AI chat service is used.
- Card data, drafts, chats, and settings stay in the local browser/server unless you deliberately deploy or share the files.
- If other people run the prototype, they install Ollama and pull a model on **their own** machine. A cloud deployment such as Render cannot reach your personal Ollama service.

Optional environment variables before starting `server.py`:

```bash
set OLLAMA_HOST=http://127.0.0.1:11434
set OLLAMA_MODEL=qwen2.5:7b-instruct
```

On macOS/Linux use `export` instead of `set`. Only change `OLLAMA_HOST` to an address on your own trusted network.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Status says “Run this app with python server.py…” | Use `serve.bat` or `python server.py`, not `python -m http.server`. |
| “Ollama not reachable” | Start the Ollama app or run `ollama serve`; check <http://localhost:11434/api/tags>. |
| “Ollama is running, but no models found” | Run `ollama pull qwen2.5:7b-instruct`, then click **Refresh**. |
| AI button is not visible | Switch from Manager View to Agent Page / Agent View. |
| Slow first answer | The model is loading into memory; wait and retry. |
| Port 4173 already in use | Stop the other server or use `--port 4174` and open that port. |
| PowerShell `curl` fails | Use `curl.exe` or `Invoke-RestMethod` in PowerShell. |
| Cloud site AI is offline | Expected: the hosted demo cannot see Ollama running on your PC. Run the local version. |

Quick local API checks:

```bash
curl.exe http://127.0.0.1:4173/api/ollama/status
```

The response should show `"running": true` and your installed model names.

## Files involved

- `server.py` — local static server plus `/api/ollama/status`, `/api/ollama/models`, and `/api/ollama/chat` proxy endpoints.
- `app.js` — Agent-view chat, card context, JSON guardrails, and draft actions.
- `index.html` / `styles.css` — AI Assistant panel and responsive layout.
- `serve.bat` — Windows launcher that starts `python server.py`.
