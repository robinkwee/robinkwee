# Supabase schema

The app uses one table in Supabase, `workouts`, read by `lib/workouts.ts` for the `/log`
activity heatmap and written by `POST /api/habits/workout`.

It is reached with `SUPABASE_SERVICE_ROLE_KEY` from server code only. Without
`SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` the log page renders an empty
heatmap rather than failing.

Note:
- Essay subscriptions (`/subscribe` → `POST /api/subscribe`) use **Vercel Neon** (`DATABASE_URL` / `POSTGRES_URL`) and auto-create their tables (`subscribers`, `essay_sends`, `essay_deliveries`) on first use; see `lib/subscribers.ts`.
- Bookings are not stored here — Calendly owns scheduling data.
