# EdgeIQ — Contest Lifecycle

The contest state machine is defined in `modules/contests/contest.state-machine.ts`. All status transitions are enforced through `isValidTransition()` — no code should update `contest.status` directly without going through `transitionContestStatus()` in `modules/contests/contest.service.ts`.

---

## States

| Status | Description |
|--------|-------------|
| `DRAFT` | Contest has been created but not yet published. No entries accepted. |
| `SCHEDULED` | Contest is published and visible but not yet open. Entry window has not started. |
| `OPEN` | Entry window is live. Users can submit predictions and pay entry fees. |
| `LOCKED` | Entry window has closed. No new entries or changes accepted. Awaiting resolution. |
| `RESOLVING` | Official price is being fetched and verified. Scoring and payout calculation in progress. |
| `RESOLVED` | Scoring and payouts are complete. Results are final and visible to all users. |
| `VOIDED` | Contest was voided after entries were accepted. All entry fees must be refunded. |
| `CANCELED` | Contest was canceled before any entries were accepted. No refunds needed. |

---

## Transition Diagram

```
                     CANCELED
                     ^
                     |
DRAFT ──────────► SCHEDULED ──────────► OPEN ──────────► LOCKED ──────────► RESOLVING ──────────► RESOLVED
  |                                      |                 |
  └──────────────────────────────────────┤                 |
                                   VOIDED ◄────────────────┘
```

Valid transitions in full:

```
DRAFT      → SCHEDULED, CANCELED
SCHEDULED  → OPEN, CANCELED
OPEN       → LOCKED, VOIDED
LOCKED     → RESOLVING, VOIDED
RESOLVING  → RESOLVED
RESOLVED   → (terminal)
VOIDED     → (terminal)
CANCELED   → (terminal)
```

---

## What Triggers Each Transition

| Transition | Trigger |
|------------|---------|
| `DRAFT → SCHEDULED` | Operator publishes the contest in admin UI |
| `SCHEDULED → OPEN` | Operator opens the contest (currently manual; should eventually be time-triggered based on `opensAt`) |
| `OPEN → LOCKED` | Operator locks the contest (should be automated when `locksAt` is reached) |
| `LOCKED → RESOLVING` | Operator triggers resolution (should be automated when `resolvesAt` is reached) |
| `RESOLVING → RESOLVED` | Resolution process completes — official price fetched, scoring run, payouts calculated |
| `OPEN → VOIDED` | Operator voids a live contest (unusual — triggers full refund) |
| `LOCKED → VOIDED` | Operator voids after lock but before resolution (triggers full refund) |
| `DRAFT → CANCELED` | Operator cancels before publication (no financial impact) |
| `SCHEDULED → CANCELED` | Operator cancels before opening (no financial impact) |

All transitions call `transitionContestStatus(id, newStatus, actorId)` which validates the move, updates the DB, and writes an `AuditLog` entry.

**Note:** Automated time-based triggers (cron jobs or queue workers that fire at `opensAt`, `locksAt`, `resolvesAt`) are not yet implemented. All transitions are currently manual operator actions.

---

## Voided / Canceled — Refund Behavior

### CANCELED (from DRAFT or SCHEDULED)
No entries exist yet. No financial action required. Contest is simply removed from public view.

### VOIDED (from OPEN or LOCKED)
Entries exist and entry fees have been collected. A full refund must be issued to every confirmed/locked entry.

**Refund flow (not yet automated — needs implementation):**

1. Fetch all entries for the contest with status `CONFIRMED` or `LOCKED`
2. For each entry, call `ledgerService.recordRefund(userId, contestId, entryId, entryFeeCents)` (function not yet written — see `ledger.service.ts` for the pattern from `recordPayout`)
3. Set each entry's status to `REFUNDED`
4. Create a `Transaction` record with category `VOID_RETURN` for each user
5. Write an `AuditLog` entry with action `REFUND_ISSUED` for each entry

The double-entry for a refund reverses the entry fee:
- Debit `PRIZE_POOL` account by entry fee amount
- Credit `USER_AVAILABLE` account by entry fee amount

---

## Scoring Flow

Implemented in `modules/scoring/scoring.engine.ts` — `scoreEntries()`.

Formula: **v1_absolute_diff**

1. For each entry, compute `accuracyGapCents = |predictionCents - officialValueCents|`
2. Sort entries ascending by gap (smallest gap = best)
3. Assign ranks; ties share the same rank number, and the next rank number is skipped
   - Example: two entries tied at gap 50 both get rank 1; next entry gets rank 3

`scoreEntries()` is a **pure function** — no DB reads or writes. It takes `Entry[]` and `officialValueCents`, returns `ScoredEntry[]`.

After scoring, the calling code (not yet implemented for production) must:
- Update each `Entry` record with `accuracyGapCents`, `rank`, and status `SCORED`
- Create the `ContestResolution` record

---

## Payout Flow

Implemented in `modules/payouts/payout.calculator.ts` — `calculatePayouts()`.

Structure: **v1_top3** (top 3 places only)

1. `platformFeeCents = floor(prizePoolCents * platformFeePct)` — default 10%
2. `distributablePoolCents = prizePoolCents - platformFeeCents`
3. Top 3 unique ranks receive 60% / 30% / 10% of `distributablePoolCents`
4. If fewer than 3 unique ranks exist, the available splits are renormalized to sum to 100%
5. Tied entries at a paid rank **split** that rank's share equally (floor division; remainder is discarded)

`calculatePayouts()` is also a **pure function**. It returns a `PayoutStructure` with per-entry `PayoutCalculation[]`.

After payout calculation, the calling code (not yet implemented for production) must:
- Create `Payout` records for each winner
- Call `ledgerService.recordPayout()` for each winner
- Update winning `Entry` records with `payoutAmountCents` and status `PAID`
- Update `Entry` records for non-winners with status `SCORED` (they are scored but not paid)

---

## Implementation Status

| Step | Status |
|------|--------|
| State machine definition | ✅ Implemented (`contest.state-machine.ts`) |
| `transitionContestStatus()` with audit log | ✅ Implemented (`contest.service.ts`) |
| Scoring engine (`scoreEntries`) | ✅ Implemented, pure function |
| Payout calculator (`calculatePayouts`) | ✅ Implemented, pure function |
| Automated time-based transitions | ❌ Not implemented — all transitions are manual |
| Official price fetching (market data adapter) | ❌ Stub only |
| Full resolution orchestration (DB writes after scoring) | ❌ Not implemented |
| Refund on void | ❌ Not implemented — `recordRefund()` not yet written |
| `Transaction` record creation alongside journal entries | ⚠️ Partial — needs wiring |
