# EdgeIQ — Naming Conventions

These are the patterns established across the codebase. New code must follow them consistently.

---

## File Naming

| Type | Pattern | Examples |
|------|---------|---------|
| Next.js page | `page.tsx` | `app/(app)/lobby/page.tsx` |
| Next.js layout | `layout.tsx` | `app/(app)/layout.tsx` |
| API route | `route.ts` | `app/api/contests/route.ts` |
| Service module | `<domain>.service.ts` | `modules/contests/contest.service.ts` |
| State machine | `<domain>.state-machine.ts` | `modules/contests/contest.state-machine.ts` |
| Engine / calculator | `<domain>.engine.ts` / `<domain>.calculator.ts` | `modules/scoring/scoring.engine.ts` |
| Adapter | `<integration>.adapter.ts` | `lib/adapters/kyc.adapter.ts` |
| React component | `<kebab-case>.tsx` | `components/challenge/challenge-card.tsx` |
| Shared types | `domain.ts`, `enums.ts` | `types/domain.ts` |
| Constants | `constants.ts` | `lib/constants.ts` |
| Utilities | `utils.ts` | `lib/utils.ts` |

---

## Component Naming

React components use **PascalCase** for the exported function name, matching the filename in PascalCase form.

```typescript
// File: components/challenge/challenge-card.tsx
export function ChallengeCard({ contest }: { contest: ContestDisplay }) { ... }

// File: components/ui/badge.tsx
export function Badge({ ... }) { ... }
```

Component folders are organized by domain:
- `components/ui/` — primitive/generic components (Button, Badge, Avatar, etc.)
- `components/layout/` — app shell, navigation, page wrappers
- `components/challenge/` — challenge/contest-specific UI
- `components/leaderboard/` — leaderboard rows and lists
- `components/wallet/` — wallet balance and transaction components
- `components/profile/` — user profile components
- `components/admin/` — admin-specific components

---

## Function Naming

| Type | Pattern | Examples |
|------|---------|---------|
| Data fetchers (async, DB) | `get<Entity>()` | `getOpenContests()`, `getUserById()` |
| State transitions | `transition<Entity>Status()` | `transitionContestStatus()` |
| Validators | `isValid<Thing>()` | `isValidTransition()` |
| Pure scoring/calc | verb-first descriptive | `scoreEntries()`, `calculatePayouts()` |
| Ledger operations | `record<Event>()` | `recordEntryFee()`, `recordPayout()` |
| Format/display | `format<What>()` | `formatCurrency()`, `formatDateTime()` |
| Parse/convert | `parseTo<Format>()` | `parseToCents()` |
| Check/guard | `is<Condition>()` | `isHot()`, `isStateRestricted()` |
| Get next state | `get<Next>()` | `getNextStatus()` |

---

## Type Naming

| Type | Pattern | Examples |
|------|---------|---------|
| Domain entity interface | `PascalCase` | `User`, `Contest`, `Entry`, `JournalLine` |
| Extended/display variant | `<Base>Display` | `ContestDisplay`, `EntryWithUser` |
| API response wrappers | `Api<Variant>` | `ApiSuccess<T>`, `ApiError`, `ApiResponse<T>` |
| Adapter interfaces | `<Name>Adapter` | `KYCAdapter`, `PaymentsAdapter` |
| Adapter request/result | `<Name>Request`, `<Name>Result` | `DepositRequest`, `KYCVerificationResult` |
| Computed/summary | `<Entity>Summary` / `<Entity>Stats` | `WalletSummary`, `ProfileStats` |

All domain types live in `types/domain.ts`. All enums live in `types/enums.ts`. Both are re-exported from `types/index.ts`. Import from `@/types/domain` or `@/types/enums` — never redefine locally.

---

## Enum Naming

All enum names and values use `SCREAMING_SNAKE_CASE`.

```typescript
export enum ContestStatus {
  DRAFT = "DRAFT",
  OPEN = "OPEN",
  RESOLVED = "RESOLVED",
  // ...
}
```

Enum values are stored as strings in the database (Prisma schema uses `String` fields with comments indicating which enum applies). This allows querying by string comparison and avoids Prisma native enum limitations.

---

## Route Naming

All route path constants are defined in `lib/constants.ts` under `ROUTES`. Use these constants everywhere — never hardcode path strings in components or pages.

```typescript
// lib/constants.ts
export const ROUTES = {
  landing: "/",
  lobby: "/lobby",
  challenge: (id: string) => `/challenges/${id}`,
  challengeLive: (id: string) => `/challenges/${id}/live`,
  challengeResults: (id: string) => `/challenges/${id}/results`,
  wallet: "/wallet",
  profile: "/profile",
  admin: {
    root: "/admin",
    users: "/admin/users",
    contests: "/admin/contests",
    transactions: "/admin/transactions",
    auditLog: "/admin/audit-log",
    payouts: "/admin/payouts",
  },
}
```

URL segments use **kebab-case**: `/audit-log`, `/challenges/[id]/live`.

API routes follow RESTful conventions:
- `GET /api/contests` — list
- `GET /api/contests/[id]` — single resource
- `POST /api/entries` — create

---

## Money Handling

**Rule: all monetary amounts are stored and computed as integers in cents.**

- Database: `Int` fields suffixed with `Cents` (e.g. `entryFeeCents`, `amountCents`, `prizePoolCents`)
- TypeScript types: `number` typed fields suffixed with `Cents`
- Display: always use `formatCurrency(cents: number): string` from `lib/utils.ts`
- Compact display: use `formatCurrencyCompact(cents)` for summary views
- Parsing user input: use `parseToCents(value: string): number` from `lib/utils.ts`
- Accuracy gap display: use `formatGap(cents)` — renders as `±$79.50`

Never divide by 100 outside of formatting functions. Never store floats for money.

---

## Status Transitions

**Rule: all contest status transitions must go through `transitionContestStatus()` in `modules/contests/contest.service.ts`.**

Never update `contest.status` directly via `db.contest.update()` from a route handler or component. This ensures:
- Transition validity is checked via `isValidTransition()`
- An `AuditLog` entry is written for every transition
- The single place where transitions happen makes them auditable and testable

The state machine definition (`VALID_TRANSITIONS`, `isValidTransition()`, `getNextStatus()`) lives in `modules/contests/contest.state-machine.ts` and is purely functional — no DB access.

---

## Language Rules (Product Copy)

These terms are enforced across the codebase and all user-facing copy. The distinction matters for legal classification.

| Use this | Not this |
|----------|---------|
| challenge | bet, wager |
| entry | bet |
| prediction | odds |
| payout | winnings (in gambling sense) |
| accuracy / gap | spread |
| compete / rank | gamble |
| prize pool | pot, jackpot |
