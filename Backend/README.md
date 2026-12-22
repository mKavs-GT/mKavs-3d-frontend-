# mKavs Global Tech — Backend

Lean Node.js + Express + PostgreSQL (Prisma) API powering:
- `GET /api/health` — uptime check
- `POST /api/leads` — project brief & general enquiry submissions (`ContactPage.jsx`)
- `POST /api/newsletter` — quarterly briefing signups (`Footer.jsx`)
- `GET /api/studio/availability` — live monthly slot counter (`HomePage.jsx` & `ContactPage.jsx`)

## Quick Start

```bash
cd Backend
cp .env.example .env    # Fill in DATABASE_URL (and optional RESEND_API_KEY / DISCORD_WEBHOOK_URL)
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Runs on `http://localhost:4000` by default. `frontend/vite.config.js` proxies `/api/*` straight to it during local dev (including from your phone over LAN).

## Production Notes
- Set `NODE_ENV=production`, `DATABASE_URL`, and strict `CORS_ORIGIN` (e.g. `https://mkavs.com`).
- Manage incoming leads, subscribers, and `StudioConfig.slotsRemaining` straight from your PostgreSQL dashboard (Supabase / Neon / Prisma Studio).
