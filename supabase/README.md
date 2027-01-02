# Supabase schema

The app uses two tables, reached with `SUPABASE_SERVICE_ROLE_KEY` from server code only:

1. **`workouts`** — read by `lib/workouts.ts` for the `/log` activity heatmap and written by `POST /api/habits/workout`. Without `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` the log page renders an empty heatmap rather than failing.
2. **`subscribers`** — written by `POST /api/subscribe` for the `/subscribe` essay list:

```sql
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  source text,
  created_at timestamptz not null default now()
);
```

Bookings are not stored here — Calendly owns scheduling data.
