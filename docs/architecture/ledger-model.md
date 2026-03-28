# EdgeIQ — Ledger Model

The ledger is implemented in `modules/ledger/ledger.service.ts`. It uses **double-entry bookkeeping**: every financial event produces a `JournalEntry` with at least two `JournalLine` records whose `amountCents` values sum to zero (debits equal credits).

All amounts are integers in cents. Positive `amountCents` = credit. Negative `amountCents` = debit.

---

## Account Types

Defined in `types/enums.ts` as `LedgerAccountType`.

| Account Type | `userId` | Purpose |
|-------------|----------|---------|
| `USER_AVAILABLE` | User's ID | The user's spendable balance. Credits increase it, debits decrease it. |
| `USER_PENDING` | User's ID | Funds in transit (e.g. deposit clearing). ⚠️ Not yet in active use — `getWalletSummary()` returns `pendingBalanceCents: 0` as a stub. |
| `PRIZE_POOL` | `null` | Platform-level pool holding all entry fees awaiting disbursement. Credited when an entry fee is paid, debited when a payout or refund is issued. |
| `PLATFORM_REVENUE` | `null` | Platform's collected fee revenue. Credited when entry fees are split. |
| `ESCROW` | `null` | Reserved for future use (e.g. deposit holds). Not currently used. |

Platform accounts (`userId = null`) are singleton records. They must be seeded before `ledger.service.ts` can function — the `requireLedgerAccount()` helper throws if the account does not exist.

---

## Journal Entry Model

A `JournalEntry` is the header for one financial event. It records:
- What type of event this is (`referenceType: TransactionCategory`)
- What domain record triggered it (`referenceId` — an entry ID, payout ID, etc.)
- A human-readable `description`
- Who created it (`createdBy` — null for system, operator ID for manual entries)

Each `JournalEntry` has two or more `JournalLine` child records. Each line touches one `LedgerAccount`. The sum of all `amountCents` across lines in a single entry must equal zero.

Journal records are **immutable**. Never update or delete them. Corrections are made by creating a new reversing entry.

---

## Double-Entry Principles Applied

Standard double-entry convention used in this codebase:

- **Debit** (`amountCents` negative): funds leaving an account
- **Credit** (`amountCents` positive): funds entering an account
- Every transaction involves at least one debit and one credit of equal magnitude

---

## Example: Entry Fee Recording

User pays a $5.00 entry fee for a contest with 10% platform fee.

```
JournalEntry
  referenceType: ENTRY_FEE
  referenceId:   <entry_id>
  description:   "Entry fee for contest <contest_id>"

JournalLine 1 — Debit USER_AVAILABLE
  ledgerAccountId: <user's USER_AVAILABLE account>
  amountCents:     -500    (user loses $5.00)

JournalLine 2 — Credit PRIZE_POOL
  ledgerAccountId: <platform PRIZE_POOL account>
  amountCents:     +450    (90% → $4.50 goes to prize pool)

JournalLine 3 — Credit PLATFORM_REVENUE
  ledgerAccountId: <platform PLATFORM_REVENUE account>
  amountCents:     +50     (10% → $0.50 platform fee)

Sum: -500 + 450 + 50 = 0 ✓
```

Implementation: `ledger.service.ts` — `recordEntryFee()`

---

## Example: Payout Recording

Contest resolves. Rank 1 winner receives $27.00 from the prize pool.

```
JournalEntry
  referenceType: PAYOUT_WIN
  referenceId:   <payout_id>
  description:   "Payout for contest <contest_id> to user <user_id>"

JournalLine 1 — Debit PRIZE_POOL
  ledgerAccountId: <platform PRIZE_POOL account>
  amountCents:     -2700   (prize pool loses $27.00)

JournalLine 2 — Credit USER_AVAILABLE
  ledgerAccountId: <user's USER_AVAILABLE account>
  amountCents:     +2700   (user receives $27.00)

Sum: -2700 + 2700 = 0 ✓
```

Implementation: `ledger.service.ts` — `recordPayout()`

---

## Example: Refund on Void

Contest is voided. User's $5.00 entry fee is returned.

```
JournalEntry
  referenceType: VOID_RETURN
  referenceId:   <entry_id>
  description:   "Void refund for contest <contest_id>"

JournalLine 1 — Debit PRIZE_POOL
  ledgerAccountId: <platform PRIZE_POOL account>
  amountCents:     -500    (prize pool loses $5.00)

JournalLine 2 — Credit USER_AVAILABLE
  ledgerAccountId: <user's USER_AVAILABLE account>
  amountCents:     +500    (user gets $5.00 back)

Sum: -500 + 500 = 0 ✓
```

⚠️ **Not yet implemented.** A `recordRefund()` function does not yet exist in `ledger.service.ts`. See the contest lifecycle doc for what needs to be built.

---

## Balance Snapshot Pattern

`LedgerAccount.balanceCents` is maintained as a **performance cache**, updated inside the same Prisma `$transaction` block as the journal write. This means:

1. You can read a user's balance with a single `findFirst` on `LedgerAccount` — no aggregation needed
2. The snapshot is always consistent with the last committed journal entry
3. If discrepancy is suspected, truth can be recovered by: `SUM(JournalLine.amountCents) WHERE ledgerAccountId = ?`

The code comment in the schema is explicit: `balanceCents Int @default(0) // snapshot/projection — not source of truth`

---

## What Is Implemented vs. Stubbed

| Feature | Status | Location |
|---------|--------|----------|
| `recordEntryFee()` — double-entry journal + balance update | ✅ Implemented | `ledger.service.ts` |
| `recordPayout()` — double-entry journal + balance update | ✅ Implemented | `ledger.service.ts` |
| `getWalletSummary()` — reads balance snapshot + aggregates transactions | ✅ Implemented | `ledger.service.ts` |
| `recordRefund()` / `recordVoidReturn()` | ❌ Not implemented | — |
| `USER_PENDING` account usage | ⚠️ Stub — always returns 0 | `ledger.service.ts` |
| `Transaction` record creation alongside journal entries | ⚠️ Not wired — ledger writes journals but the separate `Transaction` table is not populated by the service | — |
| Deposit / withdrawal recording | ❌ Not implemented | — |
| Balance reconciliation / audit tools | ❌ Not implemented | — |
