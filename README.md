# MRKT — OceanGram Bot & Mini App (Python)

1-to-1 design copy of **MRKT** running entirely on **Python 3.12**:
- **Bot**: `aiogram 3` connected to `https://api.oceangram.pro/bot`
- **Mini App Server & API**: `FastAPI` + `uvicorn` + `Jinja2` + local real Fragment NFT artwork (`app/static/nfts/*.jpg`)

## Structure

- `main.py` — Unified entrypoint launching FastAPI (`http://localhost:5173`) and `aiogram` polling concurrently
- `app/config.py` — Environment configuration loader (`.env`)
- `app/bot.py` — OceanGram `aiogram` bot (`/start`, `/market`, `/orders`, `/storage`, `/frost`, `/hub`, `/floors`, `/profile`, `/help`)
- `app/web.py` — FastAPI server & JSON endpoints (`/api/state`, `/api/buy`, `/api/cart/*`, `/api/orders`, `/api/hub/*`, `/api/deposit`, `/api/storage/*`)
- `app/data.py` — Marketplace catalog, orders, giveaways, feed, and profile history
- `app/templates/index.html`, `app/static/css/app.css`, `app/static/js/app.js` — 1-to-1 MRKT Mini App UI

## Running

```powershell
.\.venv\Scripts\python.exe main.py
```

Set `WEBAPP_URL` in `.env` to an HTTPS tunnel URL (`cloudflared` or `ngrok`) to open the Mini App natively from the `web_app` button inside OceanGram.
