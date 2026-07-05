# Deployment Guide

## Architecture

```
[ Vercel ]  ←── Next.js UI  ──→  [ Railway ]  ←── FastAPI + Selenium backend
```

---

## API Keys You Need

| Key | Required | Where to get it |
|-----|----------|-----------------|
| `OPENROUTER_API_KEY` | ✅ Yes (for AI messages) | https://openrouter.ai/ |
| `ANTHROPIC_API_KEY` | ❌ Optional | https://console.anthropic.com/ |
| `GOOGLE_AI_API_KEY` | ❌ Optional | https://aistudio.google.com/ |

> Without `OPENROUTER_API_KEY` the app still works — it falls back to template outreach messages.

---

## Step 1 — Deploy Backend to Railway

1. Go to https://railway.app and create a new project
2. Connect your GitHub repo (or deploy from the root of this project)
3. Railway auto-detects `Procfile` → runs `uvicorn api:app ...`
4. Add environment variables in Railway dashboard:

```
OPENROUTER_API_KEY=sk-or-...
```

5. Railway will install Chrome/Chromium automatically via Nixpacks.
   If not, add a `nixpacks.toml` file:

```toml
[phases.setup]
nixPkgs = ["chromium", "chromedriver"]
```

6. Once deployed, copy your Railway URL e.g. `https://your-app.up.railway.app`
7. Test: `curl https://your-app.up.railway.app/health` → should return `{"status":"ok"}`

---

## Step 2 — Deploy Frontend to Vercel

1. Go to https://vercel.com → New Project → Import your repo
2. Set **Root Directory** to `frontend`
3. Add environment variable:

```
NEXT_PUBLIC_API_URL=https://your-app.up.railway.app
```

4. Deploy — Vercel auto-detects Next.js

---

## Local Development

### Backend
```bash
# Install dependencies
pip install -r requirements.txt

# Create .env file
cp env_example.txt .env
# Fill in OPENROUTER_API_KEY

# Run API server
uvicorn api:app --reload --port 8000
```

### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Create local env
cp .env.local.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000

# Start dev server
npm run dev
# Open http://localhost:3000
```

---

## Environment Variables Summary

### Backend (Railway)
| Variable | Description |
|----------|-------------|
| `OPENROUTER_API_KEY` | AI message generation |
| `DATABASE_PATH` | SQLite path (optional, defaults to `linkedin_sourcing.db`) |
| `PORT` | Set automatically by Railway |

### Frontend (Vercel)
| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Full URL of your Railway backend |
