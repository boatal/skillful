# EdgeIQ

**Skill-based asset price prediction platform.** Users predict closing prices of crypto and stock assets, compete on accuracy (closest prediction wins), and receive payouts based on their ranking. Entry fees range from $1–$5. This is a skill-based competition, not gambling.

> "Your accuracy is your edge."

---

## What EdgeIQ Is

EdgeIQ lets users enter cash-prize prediction contests for assets like Bitcoin, Ethereum, Apple stock, and the S&P 500. Each contest has a fixed entry fee, a prize pool accumulated from entry fees, and a specific closing price event (e.g. Friday 4pm close). Users submit their predicted price. When the contest resolves, the scoring engine ranks entries by accuracy gap — the absolute difference between each prediction and the official closing price. The top three ranked users split the distributable prize pool (60% / 30% / 10%).

**Important language:** The platform deliberately avoids gambling terminology. Contests are "challenges," submissions are "entries" or "predictions," winners receive "payouts," and the platform measures "accuracy." This is intentional and legally relevant.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 with custom design tokens |
| ORM | Prisma v7 + PostgreSQL |
| Auth | NextAuth v5 + `@auth/prisma-adapter` |
| Validation | Zod v4 |
| Fonts | DM Sans, DM Mono, Fraunces (Google Fonts) |

---

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL (local or hosted, e.g. Supabase, Railway, Neon)
- A `.env.local` file (see below)

### Environment Setup

Create `.env.local` in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/edgeiq"

# Auth (required for NextAuth)
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Add provider-specific keys here when integrating auth, KYC, payments, etc.
```

### Database Setup

```bash
# Install dependencies
npm install

# Push schema to database
npx prisma db push

# Seed the database with demo data
npx prisma db seed
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Note:** The app currently runs entirely on seed data. The database and auth are not wired to most routes yet. All screens display demo data for "Jordan M." regardless of login state.

---

## Project Structure

```
/
├── app/
│   ├── (marketing)/        # Public landing page
│   ├── (app)/              # Authenticated app shell
│   │   ├── lobby/          # Challenge lobby
│   │   ├── challenges/[id]/ # Entry flow, live leaderboard, results
│   │   ├── wallet/         # Wallet + transactions
│   │   └── profile/        # User profile + challenge history
│   ├── admin/              # Operator admin area
│   └── api/                # API routes
├── components/
│   ├── ui/                 # Primitive design system components
│   ├── layout/             # App shell, nav, page wrappers
│   ├── challenge/          # Challenge-specific components
│   ├── leaderboard/        # Leaderboard components
│   ├── wallet/             # Wallet components
│   ├── profile/            # Profile components
│   └── admin/              # Admin-specific components
├── modules/                # Business logic (domain services)
│   ├── contests/           # Contest lifecycle + state machine
│   ├── ledger/             # Double-entry ledger service
│   ├── scoring/            # Scoring engine (pure function)
│   ├── payouts/            # Payout calculator (pure function)
│   └── users/              # User + profile stats service
├── lib/
│   ├── adapters/           # External integration stubs
│   ├── db.ts               # Prisma client singleton
│   ├── utils.ts            # Formatting utilities
│   ├── constants.ts        # App-wide constants + route map
│   └── seed-data.ts        # Demo data for UI development
├── types/
│   ├── domain.ts           # All domain interfaces
│   └── enums.ts            # All enum definitions
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # DB seeding script
└── docs/
    ├── architecture/       # Technical architecture docs
    └── design/             # Design system docs
```

---

## Key Concepts

### Contest Lifecycle

Contests move through a state machine: `DRAFT → SCHEDULED → OPEN → LOCKED → RESOLVING → RESOLVED`. Voiding (with full refunds) is possible from `OPEN` or `LOCKED`. Cancellation (no refunds needed) is possible from `DRAFT` or `SCHEDULED`.

All transitions go through `transitionContestStatus()` in `modules/contests/contest.service.ts`, which validates the move and writes an audit log entry.

See `docs/architecture/contest-lifecycle.md` for the full diagram and scoring/payout flow details.

### Ledger Model

The platform uses double-entry bookkeeping. Every financial event (entry fee, payout, refund) creates a `JournalEntry` with child `JournalLine` records whose amounts sum to zero. Account balances on `LedgerAccount.balanceCents` are maintained as a performance snapshot — the `JournalLine` records are the source of truth.

Three ledger account types are active: `USER_AVAILABLE` (user balance), `PRIZE_POOL` (accumulated entry fees), and `PLATFORM_REVENUE` (collected fees).

See `docs/architecture/ledger-model.md` for transaction examples.

### Scoring

The scoring engine (`modules/scoring/scoring.engine.ts`) is a pure function. It takes an array of `Entry` objects and the official resolved value, computes `accuracyGapCents = |predictionCents - officialValueCents|` for each, and returns ranked results. Ties share the same rank; the next rank is skipped.

### Payouts

The payout calculator (`modules/payouts/payout.calculator.ts`) is a pure function. It takes scored entries, the prize pool, and the platform fee rate, and returns per-entry payout amounts. The default structure is top-3 receiving 60% / 30% / 10% of the distributable pool (pool minus platform fee). Tied entries at a paid rank split that rank's share equally.

---

## What's Implemented vs. Stubbed

### Fully Implemented

- ✅ Complete UI — all screens render correctly with seed data
- ✅ Design system — color tokens, typography, component library
- ✅ Domain types and enums — single source of truth in `types/`
- ✅ Prisma schema — all tables modeled correctly
- ✅ Contest state machine — valid transitions, invalid transition rejection
- ✅ `contest.service.ts` — `getOpenContests()`, `getContestById()`, `getContestWithEntries()`, `transitionContestStatus()` with audit logging
- ✅ `ledger.service.ts` — `recordEntryFee()`, `recordPayout()`, `getWalletSummary()`
- ✅ `scoring.engine.ts` — pure function, formula v1_absolute_diff
- ✅ `payout.calculator.ts` — pure function, handles ties and partial fields
- ✅ `user.service.ts` — `getUserById()`, `getProfileStats()`, `getChallengeHistory()`
- ✅ Adapter interfaces for KYC, payments, market data, geolocation (interface contracts defined)

### Partially Implemented / Stubbed

- ⚠️ Auth — `next-auth` + `@auth/prisma-adapter` installed, but no `auth.ts` config exists and no session guards are applied to any route
- ⚠️ API routes — all return seed data; the service functions exist to replace them but the swap is not wired
- ⚠️ Admin payout approval — UI allows approve/hold but only updates local React state, no DB write
- ⚠️ `Transaction` records — `ledger.service.ts` writes journal entries but does not currently create corresponding `Transaction` table records
- ⚠️ `USER_PENDING` account — account type defined but `pendingBalanceCents` always returns 0

### Not Implemented (Stubs Only)

- ❌ KYC / identity verification — `kycAdapter` always returns `PENDING`, webhook throws
- ❌ Payment processor — `paymentsAdapter` returns fake success immediately
- ❌ Market data — `marketDataAdapter` returns hardcoded prices
- ❌ Geolocation enforcement — `geolocationAdapter` always returns `isAllowed: true`
- ❌ Refund on void — `recordRefund()` does not exist in `ledger.service.ts`
- ❌ Automated time-based contest transitions — all transitions are manual
- ❌ Full resolution orchestration — scoring and payout engines are written but not wired to DB writes after resolution
- ❌ Notifications (email/push) — no adapter or implementation exists
- ❌ Deposit / withdrawal UI — users have no way to add or withdraw funds
- ❌ Global rank computation — `getProfileStats()` always returns `globalRank: null`

---

## Phased Roadmap

### Phase 1 — Core Backend (Prerequisite for any real money)

1. Configure and test NextAuth auth provider
2. Apply session guards to all `(app)` routes and API handlers
3. Apply role guard to `admin/` routes
4. Wire API routes to service functions instead of seed data
5. Write `POST /api/entries` to real DB (auth + ledger + contest validation)
6. Write `recordRefund()` and `recordVoidReturn()` in `ledger.service.ts`
7. Create corresponding `Transaction` records alongside journal writes

### Phase 2 — External Integrations (Required for real money)

1. Implement geolocation enforcement (Vercel Edge geo or MaxMind) — **legal requirement**
2. Implement KYC adapter (Persona or Onfido) — **legal requirement**
3. Implement payment processor (Stripe) for deposits
4. Implement payout/ACH processor (Stripe Payouts or Dwolla)
5. Wire market data adapter (Polygon.io) for real prices
6. Add email notifications (Resend) for results and payouts

### Phase 3 — Automation and Operations

1. Implement automated contest transitions via cron job or queue (fire at `opensAt`, `locksAt`, `resolvesAt`)
2. Implement full resolution orchestration (fetch price → score → calculate payouts → write DB → notify)
3. Wire admin payout approval to actual DB + payout provider API call
4. Implement deposit and withdrawal UI for users
5. Build balance reconciliation tooling (compare `balanceCents` snapshot against summed journal lines)
6. Implement global rank computation job

### Phase 4 — Growth Features

1. Referral program
2. Push notifications (if mobile app is added)
3. Multi-entry contest types
4. Additional market symbols
5. User tier/achievement system (framework exists, rewards TBD)

---

## Important Warnings

**Do not go live with real money until the following are in place:**

1. **Geolocation enforcement.** The current stub always allows all users. Operating a real-money skill game in restricted US states (WA, ID, AZ, LA, and others) without enforcement is a legal violation. See `lib/adapters/geolocation.adapter.ts` for the restricted state list.

2. **KYC verification.** Identity verification is required before allowing withdrawals above IRS reporting thresholds ($600/year). The current stub never verifies anyone.

3. **Real payment processing.** The payments stub returns fake success immediately. No real funds move.

4. **Auth session guards.** Currently, all pages including `/admin` are publicly accessible to any unauthenticated user.

5. **Legal review.** Skill-based competition with real-money entry fees is regulated differently by jurisdiction. Get legal sign-off on your operating states, KYC obligations, IRS 1099 reporting, and prize pool structure before accepting real payments.

6. **Payout rounding behavior.** When multiple entries tie at a paid rank, the split uses floor division and any remainder cent is discarded to avoid overpaying. The total distributed may be fractionally less than `distributablePoolCents`. Confirm this is acceptable to your legal/compliance team.

---

## Documentation

| Document | Description |
|----------|-------------|
| `docs/architecture/overview.md` | Product identity, stack, data flow, service boundaries |
| `docs/architecture/route-map.md` | Every route — method, path, auth status, data source |
| `docs/architecture/domain-model.md` | All domain models with field descriptions |
| `docs/architecture/contest-lifecycle.md` | State machine, transitions, scoring, payout flow |
| `docs/architecture/ledger-model.md` | Double-entry accounting, account types, transaction examples |
| `docs/architecture/integration-boundaries.md` | All external integrations — status, vendors, what to build |
| `docs/architecture/naming-conventions.md` | File, function, type, enum, money, and route naming patterns |
| `docs/design/design-system-notes.md` | Color tokens, typography, component inventory, visual patterns |
