# Bella Restaurant — Production Full-Stack Website

A responsive restaurant website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React, backed by **Supabase PostgreSQL** via server-side Node.js / Vercel Serverless API routes.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend API:** Node.js HTTP server (`server/server.mjs` locally) & Vercel Serverless Functions (`api/*.mjs`)
- **Database:** Supabase PostgreSQL (`public.reservations` & `public.food_orders`) with Row Level Security (RLS)

## Security & Architecture Highlights
- **Server-Side Database Access Only:** All reads and writes go through `/api/reservations` and `/api/orders` using `SUPABASE_SERVICE_ROLE_KEY` on the server.
- **No Exposed Secrets:** `SUPABASE_SERVICE_ROLE_KEY` is never prefixed with `VITE_` and never shipped to browser bundles.
- **Row Level Security (RLS):** Direct `anon` and `authenticated` access to `reservations` and `food_orders` is blocked in [schema.sql](supabase/schema.sql).
- **Duplicate & Input Protection:** Server-side validation enforces valid fields, future dates, allowed time slots/seating areas, and database unique indexes prevent duplicate active bookings (`409 Conflict`).

---

## Supabase Database Setup

1. **Create a Supabase Project**
   - Sign in at [supabase.com](https://supabase.com) and create a new project.
2. **Run the Database Schema**
   - Open your Supabase Dashboard → **SQL Editor** → **New query**.
   - Paste the entire contents of `supabase/schema.sql` and click **Run**.
   - This creates:
     - `public.reservations` (with duplicate active-booking unique indexes & `updated_at` trigger)
     - `public.food_orders` (with duplicate active-order fingerprint protection & `updated_at` trigger)
     - Row Level Security (RLS) policies blocking direct public access
3. **Copy Your Server Credentials**
   - Go to **Project Settings → API** in Supabase.
   - Copy:
     - **Project URL** → `SUPABASE_URL`
     - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY` (keep strictly secret!)
4. **Configure Local Environment**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` inside `.env` (never commit `.env`).
5. **Configure Vercel Environment (Before Deploying)**
   - In your Vercel Project → **Settings → Environment Variables**, add:
     - `SUPABASE_URL`
     - `SUPABASE_SERVICE_ROLE_KEY`

---

## Run Locally

```bash
npm install
npm run dev:full
```

- **Frontend:** http://localhost:5173/ (proxies `/api/*` to `http://localhost:4000`)
- **Backend Health Check:** http://localhost:4000/api/health

You can also run frontend and backend separately:
```bash
npm run server   # Loads .env and runs local API on port 4000
npm run dev      # Runs Vite dev server on port 5173
```

## Build & Verify

```bash
npx tsc -b
npm run build
npm run lint
```
