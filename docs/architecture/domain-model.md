# EdgeIQ — Domain Model

All domain types are defined in `types/domain.ts`. All enum values are defined in `types/enums.ts`. These are the canonical sources — do not redefine types or enums elsewhere.

All monetary amounts are stored as **integers in cents**. Never store or compute in dollars. Use `formatCurrency(cents)` from `lib/utils.ts` for any display output.

---

## User

**Schema:** `prisma/schema.prisma` — `model User`
**Type:** `types/domain.ts` — `interface User`

Represents a registered platform participant.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` (cuid) | Primary key |
| `email` | `string` (unique) | Login identifier |
| `emailVerified` | `DateTime?` | Set by NextAuth on email confirmation |
| `displayName` | `string` | Human-readable name shown in leaderboards |
| `handle` | `string` (unique) | `@handle` used in profile URLs and leaderboards |
| `avatarInitials` | `string` | 2-character initials for avatar display |
| `avatarColor` | `string` | Hex color for avatar background |
| `role` | `UserRole` | `USER`, `ADMIN`, or `OPERATOR` |
| `accountStatus` | `AccountStatus` | `ACTIVE`, `SUSPENDED`, `BANNED`, `PENDING_VERIFICATION` |
| `verificationStatus` | `VerificationStatus` | `UNVERIFIED`, `PENDING`, `VERIFIED`, `REJECTED` |
| `riskStatus` | `RiskStatus` | `LOW`, `MEDIUM`, `HIGH`, `BLOCKED` |
| `jurisdiction` | `string?` | ISO 3166-1 alpha-2 country code (e.g. `"US"`) |
| `createdAt` / `updatedAt` | `DateTime` | Timestamps (UTC) |

**Purpose:** Central identity record. Related to `Entry[]`, `Transaction[]`, `LedgerAccount[]`, and `AuditLog[]` (as actor).

---

## LedgerAccount

**Schema:** `model LedgerAccount`
**Type:** `interface LedgerAccount`

Represents a financial sub-account. Each user has at minimum one `USER_AVAILABLE` account. Platform-level accounts (`PRIZE_POOL`, `PLATFORM_REVENUE`, `ESCROW`) have `userId = null`.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` (cuid) | Primary key |
| `userId` | `string?` | Null for platform accounts |
| `accountType` | `LedgerAccountType` | See account types below |
| `balanceCents` | `int` | **Snapshot/projection only** — not source of truth |
| `createdAt` | `DateTime` | — |

### Account Types (`LedgerAccountType`)

| Value | Purpose |
|-------|---------|
| `USER_AVAILABLE` | User's spendable balance |
| `USER_PENDING` | User funds in transit / pending clearance (⚠️ not yet in use) |
| `PLATFORM_REVENUE` | Platform's collected fees |
| `PRIZE_POOL` | Accumulated entry fees waiting for payout |
| `ESCROW` | Reserved for future use |

### Balance as Projection Pattern

`balanceCents` on `LedgerAccount` is a **snapshot** — a running total maintained as a performance cache so you can read a user's balance with a single row lookup. It is updated atomically inside the same database transaction as the journal write.

**The `JournalLine` records are the authoritative source of truth.** If the snapshot ever diverges from the sum of journal lines (e.g., due to a bug), the correct balance can always be recomputed by summing all `JournalLine.amountCents` for the account.

---

## JournalEntry + JournalLine

**Schema:** `model JournalEntry`, `model JournalLine`
**Types:** `interface JournalEntry`, `interface JournalLine`

Implements immutable double-entry bookkeeping. A `JournalEntry` is the header record for a financial event. It has one or more `JournalLine` child records — each line debits or credits a specific `LedgerAccount`.

**Rule: journal lines within a single entry must sum to zero** (debits = credits). This is the core double-entry invariant. It is enforced by code in `modules/ledger/ledger.service.ts`, not the database schema.

### JournalEntry

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `referenceType` | `TransactionCategory` | What kind of event this records |
| `referenceId` | `string` | ID of the associated domain record (entry ID, payout ID, etc.) |
| `description` | `string` | Human-readable description for audit trail |
| `createdAt` | `DateTime` | Immutable timestamp |
| `createdBy` | `string?` | Operator user ID for manual entries |

### JournalLine

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `journalEntryId` | `string` | FK to parent JournalEntry |
| `ledgerAccountId` | `string` | FK to affected LedgerAccount |
| `amountCents` | `int` | **Positive = credit, negative = debit** |
| `createdAt` | `DateTime` | Immutable timestamp |

Journal records are **never deleted or updated** after creation. Corrections are made by creating a new reversing entry.

---

## Transaction

**Schema:** `model Transaction`
**Type:** `interface Transaction`

A user-facing, denormalized view of financial activity. Displayed in wallet history. Created alongside journal entries so the UI has a simple table to query without joining across journal lines.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `userId` | `string` | Owning user |
| `category` | `TransactionCategory` | `ENTRY_FEE`, `PAYOUT_WIN`, `DEPOSIT`, `WITHDRAWAL`, `REFUND`, `VOID_RETURN`, `PLATFORM_FEE`, `ADJUSTMENT` |
| `amountCents` | `int` | Positive = credit (in), negative = debit (out) |
| `status` | `TransactionStatus` | `PENDING`, `COMPLETED`, `FAILED`, `REVERSED` |
| `description` | `string` | Display text |
| `contestId` | `string?` | Associated contest, if any |
| `referenceId` | `string?` | Correlation ID for external payment processors |
| `createdAt` | `DateTime` | — |

**Relationship to ledger:** Every financial event should produce both a `JournalEntry` (double-entry truth) and a `Transaction` record (user-facing display). Currently in the codebase, `ledger.service.ts` creates journal entries; the creation of corresponding `Transaction` records is not yet wired.

---

## Contest

**Schema:** `model Contest`
**Type:** `interface Contest`, `interface ContestDisplay` (computed extension)

The central domain object. Represents one prediction challenge.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `title` | `string` | Display name (e.g. "BTC Friday Close") |
| `marketSymbol` | `MarketSymbol` | `BTC_USD`, `ETH_USD`, `AAPL`, `SOL_USD`, `SPY` |
| `contestType` | `ContestType` | Always `CLOSEST_PREDICTION` (only type implemented) |
| `entryFeeCents` | `int` | Entry fee in cents; options are $1 (100), $2 (200), $5 (500) |
| `prizePoolCents` | `int` | Total accumulated prize pool (grows as entries are paid) |
| `platformFeePct` | `float` | Platform take rate; default 10% (`0.1`) |
| `status` | `ContestStatus` | See Contest Lifecycle doc |
| `capacity` | `int?` | Max entries; null = unlimited |
| `opensAt` / `locksAt` / `resolvesAt` | `DateTime` | Lifecycle timestamps |
| `scoringFormulaVersion` | `string` | Currently `"v1_absolute_diff"` |
| `officialDataSource` | `string` | e.g. `"coinbase_close"` — identifies which adapter + method to call |
| `stateRestrictions` | `string[]` | Jurisdiction codes where this contest is blocked |
| `metadata` | `Json` | Flexible JSON for future extension |

`ContestDisplay` extends `Contest` with computed fields: `entryFeeDisplay`, `prizePoolDisplay`, `timeRemaining`, `isHot` (capacity ≥ 70% filled).

---

## Entry

**Schema:** `model Entry`
**Type:** `interface Entry`, `interface EntryWithUser`

A user's prediction submission for a specific contest. Each user may have at most one entry per contest (`@@unique([userId, contestId])`).

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `userId` | `string` | FK to User |
| `contestId` | `string` | FK to Contest |
| `predictionCents` | `int` | User's predicted price in cents |
| `lockedAt` | `DateTime?` | Set when contest moves to LOCKED |
| `status` | `EntryStatus` | `PENDING` → `CONFIRMED` → `LOCKED` → `SCORED` → `PAID` (or `REFUNDED`/`VOIDED`) |
| `accuracyGapCents` | `int?` | `|predictionCents - officialValueCents|` — set after resolution |
| `rank` | `int?` | Final rank — set after scoring |
| `payoutAmountCents` | `int?` | Amount paid out — set after payout calculation |

---

## ContestResolution

**Schema:** `model ContestResolution`
**Type:** `interface ContestResolution`

Created once when a contest completes resolution. Stores the authoritative official value and a full source snapshot for audit purposes. One-to-one with Contest (`contestId` is unique).

| Field | Type | Description |
|-------|------|-------------|
| `officialValueCents` | `int` | The resolved market price in cents |
| `sourceSnapshot` | `Json` | Full raw response from market data provider |
| `resolvedAt` | `DateTime` | Timestamp of resolution |
| `scoringRunVersion` | `string` | e.g. `"scoring_v1.2.0"` |
| `payoutRunVersion` | `string` | e.g. `"payout_v1.1.0"` |

---

## Payout

**Schema:** `model Payout`
**Type:** `interface Payout`

One record per winner per contest. Created after payout calculation. Tracks the disbursement lifecycle from calculation through processing.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Primary key |
| `userId` / `contestId` / `entryId` | `string` | Links to the winner and their entry |
| `amountCents` | `int` | Amount to disburse |
| `rank` | `int` | Winning rank |
| `status` | `PayoutStatus` | `PENDING` → `CALCULATED` → `APPROVED` → `PROCESSING` → `COMPLETED` (or `FAILED`/`HELD`) |
| `processedAt` | `DateTime?` | Set when disbursement completes |

---

## AuditLog

**Schema:** `model AuditLog`
**Type:** `interface AuditLog`

Immutable record of operator actions. Written by `contest.service.ts` on every status transition, and should be written by any admin action that changes data.

| Field | Type | Description |
|-------|------|-------------|
| `actorId` / `actorName` | `string` | The operator who took the action |
| `action` | `AuditAction` | e.g. `CONTEST_VOIDED`, `PAYOUT_APPROVED`, `USER_BANNED` |
| `entityType` | `AuditEntityType` | `USER`, `CONTEST`, `ENTRY`, `TRANSACTION`, `PAYOUT`, `LEDGER_ENTRY` |
| `entityId` | `string` | The affected record's ID |
| `details` | `Json` | Before/after state or action-specific metadata |
| `createdAt` | `DateTime` | Immutable |

Currently, `transitionContestStatus()` in `contest.service.ts` writes audit log entries automatically. Other admin actions (payout approval, user suspension) need audit log wiring.
