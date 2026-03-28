// modules/ledger/ledger.service.ts
// Double-entry ledger service for recording financial events.
// All amounts are in cents (integers).

import { db } from "../../lib/db";
import { LedgerAccountType, TransactionCategory } from "../../types/enums";
import type { WalletSummary } from "../../types/domain";
import { DEFAULT_PLATFORM_FEE_PCT } from "../../lib/constants";

// ── Helpers ───────────────────────────────────────────────────

/**
 * Finds a LedgerAccount by userId + accountType.
 * Throws if not found so callers get a clear error rather than a silent null.
 */
async function requireLedgerAccount(
  userId: string | null,
  accountType: LedgerAccountType
): Promise<string> {
  const account = await db.ledgerAccount.findFirst({
    where: { userId, accountType },
  });
  if (!account) {
    throw new Error(
      `LedgerAccount not found: userId=${userId ?? "platform"} type=${accountType}`
    );
  }
  return account.id;
}

// ── Public service functions ──────────────────────────────────

/**
 * Records an entry fee payment as a double-entry journal transaction.
 *
 * Debits:
 *   - USER_AVAILABLE account by full amountCents
 *
 * Credits:
 *   - PRIZE_POOL account by amountCents * (1 - platformFeePct)
 *   - PLATFORM_REVENUE account by amountCents * platformFeePct
 *
 * @param userId          - The user paying the entry fee
 * @param contestId       - The contest being entered
 * @param entryId         - The entry record id (used as referenceId)
 * @param amountCents     - Entry fee in cents (positive integer)
 * @param platformFeePct  - Platform fee fraction (default from constants)
 */
export async function recordEntryFee(
  userId: string,
  contestId: string,
  entryId: string,
  amountCents: number,
  platformFeePct: number = DEFAULT_PLATFORM_FEE_PCT
): Promise<void> {
  const userAccountId = await requireLedgerAccount(userId, LedgerAccountType.USER_AVAILABLE);
  const prizePoolAccountId = await requireLedgerAccount(null, LedgerAccountType.PRIZE_POOL);
  const revenueAccountId = await requireLedgerAccount(null, LedgerAccountType.PLATFORM_REVENUE);

  const platformFeeAmount = Math.floor(amountCents * platformFeePct);
  const prizePoolAmount = amountCents - platformFeeAmount;

  await db.$transaction(async (tx) => {
    const journal = await tx.journalEntry.create({
      data: {
        referenceType: TransactionCategory.ENTRY_FEE,
        referenceId: entryId,
        description: `Entry fee for contest ${contestId}`,
        lines: {
          create: [
            // Debit user available (negative = debit)
            {
              ledgerAccountId: userAccountId,
              amountCents: -amountCents,
            },
            // Credit prize pool
            {
              ledgerAccountId: prizePoolAccountId,
              amountCents: prizePoolAmount,
            },
            // Credit platform revenue
            {
              ledgerAccountId: revenueAccountId,
              amountCents: platformFeeAmount,
            },
          ],
        },
      },
    });

    // Update balance snapshots (projection — not source of truth)
    await tx.ledgerAccount.update({
      where: { id: userAccountId },
      data: { balanceCents: { decrement: amountCents } },
    });
    await tx.ledgerAccount.update({
      where: { id: prizePoolAccountId },
      data: { balanceCents: { increment: prizePoolAmount } },
    });
    await tx.ledgerAccount.update({
      where: { id: revenueAccountId },
      data: { balanceCents: { increment: platformFeeAmount } },
    });

    return journal;
  });
}

/**
 * Records a payout to a winner as a double-entry journal transaction.
 *
 * Debits:
 *   - PRIZE_POOL account by amountCents
 *
 * Credits:
 *   - USER_AVAILABLE account by amountCents
 *
 * @param userId      - The user receiving the payout
 * @param contestId   - The contest being paid out
 * @param payoutId    - The payout record id (used as referenceId)
 * @param amountCents - Payout amount in cents (positive integer)
 */
export async function recordPayout(
  userId: string,
  contestId: string,
  payoutId: string,
  amountCents: number
): Promise<void> {
  const userAccountId = await requireLedgerAccount(userId, LedgerAccountType.USER_AVAILABLE);
  const prizePoolAccountId = await requireLedgerAccount(null, LedgerAccountType.PRIZE_POOL);

  await db.$transaction(async (tx) => {
    const journal = await tx.journalEntry.create({
      data: {
        referenceType: TransactionCategory.PAYOUT_WIN,
        referenceId: payoutId,
        description: `Payout for contest ${contestId} to user ${userId}`,
        lines: {
          create: [
            // Debit prize pool (negative = debit)
            {
              ledgerAccountId: prizePoolAccountId,
              amountCents: -amountCents,
            },
            // Credit user available
            {
              ledgerAccountId: userAccountId,
              amountCents: amountCents,
            },
          ],
        },
      },
    });

    // Update balance snapshots
    await tx.ledgerAccount.update({
      where: { id: prizePoolAccountId },
      data: { balanceCents: { decrement: amountCents } },
    });
    await tx.ledgerAccount.update({
      where: { id: userAccountId },
      data: { balanceCents: { increment: amountCents } },
    });

    return journal;
  });
}

/**
 * Returns a WalletSummary for a user by aggregating their completed
 * Transaction records.
 *
 * - availableBalanceCents: read from LedgerAccount snapshot
 * - pendingBalanceCents:   STUB — always 0 until USER_PENDING accounts are used
 * - totalWonCents:         sum of PAYOUT_WIN credits
 * - totalEnteredCents:     sum of ENTRY_FEE debits (absolute value)
 * - netPnlCents:           totalWonCents - totalEnteredCents
 *
 * @param userId - User id to summarise
 */
export async function getWalletSummary(userId: string): Promise<WalletSummary> {
  const ledgerAccount = await db.ledgerAccount.findFirst({
    where: { userId, accountType: LedgerAccountType.USER_AVAILABLE },
  });

  const transactions = await db.transaction.findMany({
    where: { userId, status: "COMPLETED" },
  });

  const totalWonCents = transactions
    .filter((t) => t.category === TransactionCategory.PAYOUT_WIN)
    .reduce((sum, t) => sum + t.amountCents, 0);

  const totalEnteredCents = transactions
    .filter((t) => t.category === TransactionCategory.ENTRY_FEE)
    .reduce((sum, t) => sum + Math.abs(t.amountCents), 0);

  const netPnlCents = totalWonCents - totalEnteredCents;

  return {
    userId,
    availableBalanceCents: ledgerAccount?.balanceCents ?? 0,
    pendingBalanceCents: 0, // STUB: USER_PENDING account type not yet in use
    totalWonCents,
    totalEnteredCents,
    netPnlCents,
  };
}
