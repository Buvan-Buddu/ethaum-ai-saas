# EthAum.ai (full-stack)

Monorepo with:
- `backend/`: Node.js + Express API
- `frontend/`: React + Vite + Tailwind UI
- Supabase Postgres for data, Supabase Auth for JWTs, Supabase Storage for logo uploads

## Prereqs

- Node.js 18+ (recommended)
- A Supabase project (Postgres + Auth + Storage)

## 1) Supabase database setup

1. Open Supabase Dashboard → **SQL Editor**.
2. Run: `backend/sql/schema.sql`

That creates:
- Tables: `startups`, `reviews`, `enterprises`
- View: `startups_with_metrics`

## 2) Supabase Storage setup (logo uploads)

1. Create a bucket (example: `startup-logos`).
2. Configure bucket access/policies.

Simplest dev setup:
- Make the bucket **public**.

If you prefer private buckets, you’ll need Storage policies that allow authenticated uploads and signed URL downloads.

## 3) Environment variables

### Backend

Copy `backend/.env.example` → `backend/.env` and fill values.

Required:
- `DATABASE_URL`: Supabase Postgres connection string
- `JWT_SECRET`: Supabase JWT secret (Dashboard → Project Settings → API → JWT Settings)

Common:
- `PORT` (default `3001`)
- `CORS_ORIGIN` (default `http://localhost:5173`, comma-separated allowed)
- `DATABASE_SSL` (`true` if your connection string requires SSL)

### Frontend

Copy `frontend/.env.example` → `frontend/.env` and fill values.

Required:
- `VITE_API_BASE_URL` (example: `http://localhost:3001/api`)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SUPABASE_STORAGE_BUCKET` (example: `startup-logos`)

## 4) Run locally

### Backend

```bash
cd backend
npm install
npm start
```

Health check:
- `GET http://localhost:3001/api/health` → `{ "ok": true }`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:
- `http://localhost:5173/`

## Key routes (frontend)

- `/` landing
- `/startups` list
- `/startups/:id` profile
- `/submit` submit startup (includes optional logo upload)
- `/review/:startupId` review form
- `/quadrant` magic quadrant
- `/enterprise` enterprise matchmaking form
- `/match-results` shows the last match results
- `/dashboard` analytics (requires Supabase sign-in)

## API overview (backend)

All API routes are under `/api`.

- `GET /api/startups`
- `GET /api/startups/:id`
- `POST /api/startups`
- `POST /api/startups/:id/upvote`
- `GET /api/startups/:id/report.pdf`

- `GET /api/reviews?startupId=...`
- `POST /api/reviews`

- `POST /api/matchmaking` (returns top matches)

- `GET /api/analytics/summary` (requires `Authorization: Bearer <supabase_access_token>`)

## Notes

- The backend uses Postgres via `pg` (no in-memory arrays).
- Startup scoring + badge tiers are computed server-side.
- Fake review detection is applied on review create.
