# EdgeIQ — Architecture Overview

## Product Identity
EdgeIQ is a **skill-based cash-entry challenge platform**. Users predict asset prices, compete on accuracy (closest prediction wins), and receive payouts based on ranking. This is NOT a sportsbook, casino, or binary prediction market.

## Language Rules
- challenge (NOT bet/wager)
- entry (NOT bet)
- prediction (NOT odds)
- payout (NOT winnings in gambling sense)
- accuracy / gap (NOT spread)
- compete / rank (NOT gamble)

## Stack
- Next.js 15 App Router + TypeScript
- Tailwind CSS (custom design tokens from HTML mockup)
- Prisma ORM + PostgreSQL
- Next-Auth v5 for authentication
- Zod for validation

## Folder Structure

```
/
├── app/
│   ├── (marketing)/          # Public-facing marketing pages
│   │   └── page.tsx          # Landing page
│   ├── (app)/                # Authenticated app shell
│   │   ├── layout.tsx        # App shell with nav
│   │   ├── lobby/            # Challenge lobby
│   │   ├── challenges/[id]/  # Challenge detail + entry
│   │   │   ├── page.tsx      # Entry flow
│   │   │   └── live/         # Live leaderboard
│   │   ├── wallet/           # Wallet + transactions
│   │   └── profile/          # User profile
│   ├── admin/                # Operator admin area
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Dashboard
│   │   ├── users/
│   │   ├── contests/
│   │   ├── transactions/
│   │   └── audit-log/
│   └── api/                  # API route handlers
├── components/
│   ├── ui/                   # Primitive design system components
│   ├── layout/               # App shell, nav, page wrappers
│   ├── challenge/            # Challenge-specific components
│   ├── leaderboard/          # Leaderboard components
│   ├── wallet/               # Wallet components
│   ├── profile/              # Profile components
│   └── admin/                # Admin-specific components
├── modules/                  # Business logic domains
│   ├── contests/             # Contest lifecycle + state machine
│   ├── ledger/               # Immutable ledger + journal entries
│   ├── scoring/              # Scoring engine
│   ├── payouts/              # Payout calculation
│   └── users/                # User domain logic
├── lib/
│   ├── db.ts                 # Prisma client singleton
│   ├── utils.ts              # Shared utilities (cn, formatCurrency, etc.)
│   ├── constants.ts          # App-wide constants
│   └── adapters/             # Integration stubs (KYC, payments, data)
├── types/
│   ├── index.ts              # Re-exports
│   ├── domain.ts             # Domain types
│   └── enums.ts              # Shared enums
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── docs/
    ├── architecture/
    └── design/
```

## Data Flow
1. User browses lobby → sees active contests
2. User selects contest → enters prediction + pays entry fee
3. Contest locks → no more entries accepted
4. Official price is fetched → contest resolves
5. Scoring engine calculates accuracy gaps → ranks entries
6. Payout engine calculates amounts → credits ledger accounts
7. User sees results + updated wallet balance

## Service Boundaries
- **Contest Service**: manages contest lifecycle, state transitions
- **Entry Service**: manages user entries, validation, locking
- **Scoring Service**: pure function — takes entries + official value → ranked scores
- **Payout Service**: takes ranked scores + prize pool → payout amounts
- **Ledger Service**: immutable journal-based accounting
- **User Service**: user CRUD, profile stats computation

## Key Architectural Rules
1. Balances are projections of ledger entries, NOT mutable fields
2. Contest state transitions are explicit and validated
3. Scoring and payout calculation are pure, deterministic functions
4. Integration adapters (KYC, payments, data feeds) are STUBS — marked clearly
5. All money amounts are stored as integers (cents) in the DB
6. All times are stored as UTC

## Production Readiness Status
- ✅ App shell, routing, component system
- ✅ Domain models + schema
- ✅ Contest lifecycle scaffolding
- ✅ Ledger model scaffolding
- ✅ Seed data for all main screens
- ⚠️ Auth is configured but needs real provider setup
- ❌ KYC/identity verification (stub only)
- ❌ Payment processor (stub only)
- ❌ Real-time market data feeds (stub only)
- ❌ Geolocation/jurisdiction enforcement (stub only)
- ❌ Payout/ACH processor (stub only)
