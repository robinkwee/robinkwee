# robinkwee.com — Project Tracker

> Robin Kwee's personal site: profile, blog, activity log, call booking, and an AI chat widget that speaks in Robin's voice.

**Single source of truth** for what this project contains, the status of every
feature, and what's planned. Update rule in `CLAUDE.md`.

**Last updated:** 2027-01-02  
**Status:** V2 live on `/`; vision hub pages (`/mission`, `/bio`, `/innovations`, `/subscribe`) added in draft PR

---

## Overview

- **Vision:** A living intellectual home and impact hub — introducing Robin's philosophy ("AI × the Physical World" for real impact, value, and delight for people), showcasing shipped innovations (PeopleDrivenAI, DigitalNuvo, PROSMASH, Padel League PH), publishing regular essays, and inviting meaningful collaboration.
- **Audience:** Founders, collaborators, recruiters, and friends landing on the site from LinkedIn / venture pages.
- **Goals (now):** Keep the page fresh as ventures evolve; keep booking reliable and abuse-resistant; selectively add interactive surfaces without bloating the page.

---

## Current Focus

What's actively in flight right now. Update when priorities shift, not just when work lands.

- ✅ **Production hardening (2026-09-15)** — fixed the broken root layout, restored CSS on `/call`, `/log` and `/blog`, and put rate limits on every public API route.
- ✅ **Booking moved to Calendly (2026-09-15)** — Calendly owns availability, invites, the Meet link, reminders and rescheduling. The custom booking system and the Aria voice agent were removed.
- 📋 Next: a real Content-Security-Policy (needs nonces via middleware for GSAP's inline styles).

---

## Tech & Architecture

- **Stack:** Next.js 16 (App Router) + React 19, TypeScript, Tailwind CSS 4.
- **AI:** Claude Haiku via `@ai-sdk/anthropic` + Vercel `ai` SDK for streaming, Node runtime.
- **Booking:** Calendly (`calendly.com/robinkwee/30-minute-meeting`), embedded on `/call` via its inline widget. Calendly owns availability, confirmation email, calendar invite, Google Meet link, reminders and rescheduling — the site stores no booking data.
- **Data:** Vercel Neon (`@neondatabase/serverless`) for `/subscribe` (`subscribers` table auto-created on first write); Supabase (`@supabase/supabase-js`) for workouts behind the activity log; flat-file markdown for blog posts (`content/posts/`).
- **Rate limiting:** in-process fixed windows, backed by Upstash Redis REST when configured (`lib/rate-limit.ts`).
- **Hosting:** Vercel.
- **Repo:** GitHub `robinkwee/robinkwee`.

### Directory map

```
.
├── app/                     Next.js App Router
│   ├── layout.tsx           Root layout — owns <html>/<body>, fonts, site metadata
│   ├── page.tsx             Home → Landing (particle scene)
│   ├── Landing.tsx          Animated landing experience
│   ├── ParticleScene.tsx    WebGL particle effects
│   ├── globals.css          Tailwind entry + base document styles
│   ├── v2.css               Landing-specific styling (scoped under .v2-root)
│   ├── not-found.tsx        Custom 404
│   ├── error.tsx            Route error boundary
│   ├── global-error.tsx     Root-layout error boundary
│   ├── favicon.ico          Browser tab icon (from avatar.jpg)
│   ├── apple-icon.png       iOS home screen icon (from avatar.jpg)
│   ├── robots.ts            robots.txt
│   ├── sitemap.ts           sitemap.xml
│   ├── old/                 Original profile + UI (archived at /old)
│   ├── components/          Shared subpage chrome (`SubpageNav.tsx`)
│   ├── mission/             Philosophy & first-principles manifesto (`/mission`)
│   ├── bio/                 Multi-lens narrative biography (`/bio`)
│   ├── innovations/         Living venture case studies & milestones (`/innovations`)
│   ├── subscribe/           Essay newsletter signup (`/subscribe`)
│   ├── unsubscribe/         Unsubscribe confirmation page (linked from emails)
│   ├── blog/                Blog index + dynamic [slug] + rss.xml
│   ├── log/                 Activity heatmap (workouts + habits)
│   ├── call/                Calendly booking page
│   │   ├── page.tsx         Route, metadata, unconfigured fallback
│   │   └── CalendlyEmbed.tsx   Inline widget + blocked-script fallback
│   └── api/
│       ├── chat/            Claude Haiku streaming chat
│       ├── habits/          Habits read/write (Supabase)
│       ├── subscribe/       Rate-limited newsletter signup (Vercel Neon)
│       ├── unsubscribe/     One-click unsubscribe (RFC 8058)
│       └── cron/essays/     Daily job that emails new essays to subscribers
├── content/                 Markdown blog posts + `workouts.json` source
├── lib/
│   ├── calendly.ts          Scheduling-link validation + embed params
│   ├── innovations.ts       Structured venture & milestone data for `/innovations`
│   ├── subscribers.ts       Essay list storage: schema, signup, unsubscribe, delivery claims
│   ├── essay-email.ts       Which essays are due, email body, Resend batches
│   ├── manila.ts            Manila calendar helpers
│   ├── habits.ts            Habit grid, streaks, weekly stats
│   ├── rate-limit.ts        Fixed-window limiter (memory / Upstash)
│   ├── http.ts              Client IP, JSON helpers, message sanitising
│   └── system-prompt.ts, markdown.ts, github-contributions.ts, workouts.ts
├── supabase/                Schema notes
├── public/                  Static assets (headshot, logos, favicons)
├── __tests__/               Vitest unit + route tests
├── vercel.json              Cron schedule for essay emails
├── .env.example             Every environment variable, documented
├── CHANGELOG.md             Per-release notes
├── PROJECT.md               ← this file
└── CLAUDE.md                Agent instructions (incl. update rule)
```

---

## Feature Inventory

Status legend: ✅ Done · 🚧 In progress · 📋 Planned

### Main site
- ✅ Landing page — animated particle scene, venture rows, thesis, writing & notes links, 3-way collaboration pathways, contact. Intro overlay has a failsafe so a GSAP failure can never leave the page blank or scroll-locked; hidden entirely when scripting is off.
- ✅ Vision hub pages — `/mission` (how I think about impact, value, and delight), `/bio` (plain-spoken bio), `/innovations` (venture details driven by `lib/innovations.ts`), and `/subscribe` (post signup).
- ✅ Blog — index + `/blog/[slug]` from markdown in `content/posts/` (remark + rehype + highlighting); `rss.xml`.
- ✅ Activity log (`/log`) — heatmap of workouts + habits, Manila-local dates and streaks.
- ✅ AI chat widget — Claude Haiku, Robin's persona (`lib/system-prompt.ts`), rate limited per IP.
- ✅ Archived V1 profile at `/old`.

### Booking (`/call`)
- ✅ **Calendly inline embed** — availability, confirmation, calendar invite, Google Meet link, reminders and rescheduling are all Calendly's. Themed to the site's palette via embed parameters.
- ✅ **Degrades honestly** — a blocked widget (privacy extensions routinely block Calendly) collapses to a direct "Open the booking page" button rather than a screen-high hole; no JavaScript gets a plain link; a malformed `NEXT_PUBLIC_CALENDLY_URL` override warns and falls back to the default rather than taking the page down.
- ✅ **Origin is validated** (`lib/calendly.ts`) — only `https://calendly.com` links are embedded, so a misconfigured variable cannot point the page's iframe somewhere else.

### APIs
- ✅ `POST /api/chat` — rate limited, roles whitelisted, message length capped.
- ✅ `GET /api/habits`, `POST /api/habits/workout` — year bounded; the write path uses a constant-time secret comparison.
- ✅ `POST /api/subscribe` — rate limited, Zod email validation, stores subscribers in Vercel Neon (`DATABASE_URL` / `POSTGRES_URL`, auto-creates `subscribers` table on first write).
- 🚧 `GET /api/cron/essays` — daily at 09:00 Manila. Emails each newly published essay (dated within the last 30 days) once to everyone subscribed when sending starts, via Resend. **Won't send until `robinkwee.com` is verified in Resend and `CRON_SECRET` is set.**
- ✅ `POST /api/unsubscribe` — one-click unsubscribe by per-subscriber token; GET only redirects to `/unsubscribe` so link scanners can't unsubscribe people.

---

## Roadmap / Planned Work

- 📋 **Content-Security-Policy** — needs a nonce plumbed through middleware because the landing page relies on GSAP's inline style writes and next/font's inline styles. Other security headers already ship (`next.config.ts`).
- 📋 **Layer 2: Social-sync widget** — embed a social aggregator (Juicer.io / EmbedSocial) for Instagram + Facebook activity. LinkedIn personal-profile read API is no longer available (removed 2024) — widget only.

---

## Known Gaps / Tech Debt

- **Signups aren't confirmed by email** — anyone can enter someone else's address. Every email has an unsubscribe link, but double opt-in would be stricter.
- **Ambiguous email sends are not retried** — if Resend times out twice, that batch is treated as sent, so a subscriber may miss an essay but never gets it twice. Logged as `[essays]`.
- **The Calendly link is a constant in `lib/calendly.ts`** — booking works out of the box, but changing the event type means a code change or a `NEXT_PUBLIC_CALENDLY_URL` override plus a redeploy (`NEXT_PUBLIC_*` is inlined at build time).
- **Rate limits are per-instance without Upstash** — set `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` to share counters.
- **No Content-Security-Policy** — see Roadmap. Note the `/call` embed needs `assets.calendly.com` (script) and `calendly.com` (frame) allowed whenever one is written.
- **Booking data lives only in Calendly** — deliberate, but it means the site cannot report on or display upcoming calls.
- **README.md is the default `create-next-app` boilerplate** — PROJECT.md is the real front door.

---

## Deploy & Run

- **Local dev:** `npm install && npm run dev` (uses `dotenv-cli` to load `.env.local`; copy `.env.example` to start).
- **Build / start:** `npm run build && npm start`.
- **Checks:** `npm run check` (lint + typecheck + tests). Individually: `npm run lint`, `npm run typecheck`, `npm test`.
- **Database:** see `supabase/README.md` (one `workouts` table, used by `/log`).
- **Hosting:** Vercel — auto-deploy from `main`.
- **Env vars:** every variable is documented in `.env.example`. The ones production needs are `ANTHROPIC_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`; `NEXT_PUBLIC_CALENDLY_URL` is an optional override for the booking link.

---

## Changelog

Newest first. One-line entry per change.

- 2027-01-02 — Essay emails: daily cron sends new essays to subscribers through Resend, with one-click unsubscribe and `/unsubscribe`.
- 2027-01-02 — Humanized copy across `/`, `/mission`, `/bio`, `/innovations`, `/subscribe`, and `lib/system-prompt.ts`; removed "365 days of showing up" from the landing page, bio, nav, and `/log` heading.
- 2027-01-02 — Switched `POST /api/subscribe` to Vercel Neon (`@neondatabase/serverless`) with automatic `subscribers` table creation.
- 2027-01-02 — Added Po-Shen-inspired vision hub pages (`/mission`, `/bio`, `/innovations`, `/subscribe`), `POST /api/subscribe`, structured `lib/innovations.ts`, and 3-way collaboration pathways on the landing page.
- 2026-12-31 — replaced the default Vercel favicon with the profile photo; added an Apple home screen icon.
- 2026-09-15 — v0.2.0.0: fixed the root layout (no `<html>`/`<body>` was emitted and Tailwind never loaded on `/call`, `/log` or `/blog`); moved booking to Calendly and removed the custom booking system and Aria voice agent; rate limited every public API; removed the unused `/api/avatar-chat` and `/api/tts` proxies; fixed the streak calculation; added security headers, sitemap, robots, 404 and error boundaries.
- 2026-07-17 — Renamed GENAIO venture to PeopleDrivenAI; link updated to `peopledrivenai.org` across landing + profile.
- 2026-06-15 — **V2 LIVE** — Swapped v2 landing experience to main (`/`); original profile archived at `/old`; all routes and APIs preserved; build verified.
- 2026-06-15 — Added `PROJECT.md` (this tracker) and the project-tracking update rule in `CLAUDE.md`. Folded `TODOS.md` into Roadmap and removed it.
- 2026-05-30 — v0.1.2.0: animated night-sky background; profile defaults to dark sky gradient with blurred content panel above the stars.
- 2026-05-26 — v0.1.1.2: removed `/avatar` (Charlie Munger AI persona) demo page and its profile link.
- 2026-05-26 — v0.1.1.1: added GENAIO.org venture link; DigitalNuvo retagged Ecommerce (was AI).
- 2026-05-26 — v0.1.1.0: real headshot replaces RK placeholder; `/avatar` demo page; "Talk to my AI avatar" link on profile.
- 2026-05-25 — v0.1.0.0: initial AI-first profile (venture cards, social links), blog with Recent Writing, `/log` activity heatmap, Claude Haiku chat widget, workout/habits API.
