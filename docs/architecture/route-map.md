# EdgeIQ — Route Map

All routes in the application as of the current build. Pages within the `(app)` route group render inside the authenticated app shell. Pages within `(marketing)` are public. The `admin/` area uses a separate shell with no auth enforcement yet.

---

## Page Routes

| Path | Type | Description | Auth Required | Data Source |
|------|------|-------------|---------------|-------------|
| `/` | Page | Root redirect — forwards to `/lobby` | N | — |
| `/` (marketing) | Page | Public landing page with hero, how-it-works, open contest preview, activity feed, and bottom CTA | N | seed (`getOpenContests()`, `SEED_ACTIVITY_FEED`) |
| `/lobby` | Page | Authenticated challenge lobby with filter chips (All / Crypto / Stocks / $1/$2/$5 entry) and sort (ending-soon / prize-pool / most-players) | **STUB** (no enforcement) | seed (`getOpenContests()`) |
| `/challenges/[id]` | Page | Challenge detail view — shows asset price, prize pool, entry form; mock wallet balance hardcoded | **STUB** | seed + hardcoded mock prices |
| `/challenges/[id]/live` | Page | Live leaderboard view with countdown timer and real-time rank display | **STUB** | seed (`SEED_LEADERBOARD`) |
| `/challenges/[id]/results` | Page | Post-resolution results screen — rank hero, payout amount, performance stats, winner card | **STUB** | seed (`SEED_LEADERBOARD`, `SEED_CHALLENGE_HISTORY`) + hardcoded values |
| `/wallet` | Page | Wallet with available balance, win/entry/PnL stats, full transaction list | **STUB** | seed (`SEED_TRANSACTIONS`, `SEED_PROFILE_STATS`) + hardcoded balance |
| `/profile` | Page | User profile with tier badge, accuracy-by-market skill bars, challenge history | **STUB** | seed + hardcoded Jordan user |
| `/admin` | Page | Admin dashboard — platform metric cards (hardcoded values), recent contests table, recent transactions table | **STUB** (no role check) | hardcoded inline seed |
| `/admin/users` | Page | Admin user list with search, status filters, pagination | **STUB** | hardcoded inline seed |
| `/admin/contests` | Page | Admin contest list with status filter | **STUB** | hardcoded inline seed |
| `/admin/contests/[id]` | Page | Contest detail — metadata, status control, resolution info (if resolved), entry table, manual override placeholder | **STUB** | hardcoded inline seed (only `c1` and `c4` exist) |
| `/admin/transactions` | Page | Transaction log with category/status filters | **STUB** | hardcoded inline seed |
| `/admin/payouts` | Page | Payout review queue — Awaiting Review / Approved / Held sections; approve/hold actions update local state only | **STUB** | hardcoded inline seed |
| `/admin/audit-log` | Page | Audit log table | **STUB** | hardcoded inline seed |

---

## API Routes

| Method | Path | Description | Auth Required | Data Source |
|--------|------|-------------|---------------|-------------|
| GET | `/api/contests` | Returns all open contests | N (no enforcement) | seed (`getOpenContests()`) |
| GET | `/api/contests/[id]` | Returns a single contest by ID; falls back to first contest if not found | N | seed (`getOpenContests()`) |
| POST | `/api/entries` | Submit a prediction entry; validates body with Zod; returns stub confirmed entry | N (no enforcement) | **STUB** — no DB write, no auth, no ledger call |
| GET | `/api/wallet` | Returns wallet summary and transaction history for the current user | N (no enforcement) | seed (`SEED_TRANSACTIONS`, `SEED_PROFILE_STATS`) |
| GET | `/api/profile` | Returns user profile, stats, and challenge history | N (no enforcement) | seed (`SEED_USERS`, `SEED_PROFILE_STATS`, `SEED_CHALLENGE_HISTORY`) |

---

## Notes

- All API routes currently serve seed data. The `contest.service.ts` DB implementation exists and is ready to replace the seed calls — a `TODO` comment marks the swap point in each route.
- `POST /api/entries` is the most incomplete API route. It validates the request body and returns a mock entry but performs no DB writes, no ledger recording, no auth check, and no jurisdiction check.
- Auth middleware (`next-auth` v5 + `@auth/prisma-adapter`) is installed but no session guard is applied to any route. All pages are currently publicly accessible.
- The admin area has no role guard. Any unauthenticated user can access `/admin`.
- The `app/page.tsx` root and `app/(marketing)/page.tsx` both render a landing page — confirm routing behavior with `next.config` to ensure the marketing group resolves correctly.
