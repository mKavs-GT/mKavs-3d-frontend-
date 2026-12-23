# mKavs 3D Website — Backend

Node.js + Express 5 + PostgreSQL (Prisma) API powering the 3D website (`MKAVS_3D_Website_Prototype/mkavs-3d-site`):

- `GET /api/health` — uptime check
- `POST /api/leads` — contact modal submissions (`index.html`, `about.html`, `services.html`, `work.html`), with optional newsletter opt-in and honeypot spam protection
- `POST /api/newsletter` — newsletter signups & reactivation
- `GET /api/studio/availability` — live monthly studio slot counter

## Quick Start

```bash
cd backend
cp .env.example .env    # Fill in DATABASE_URL (and optional RESEND_API_KEY / DISCORD_WEBHOOK_URL)
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Runs on `http://localhost:4000` by default (`CORS_ORIGIN` includes `http://localhost:8000` for the 3D dev server).
