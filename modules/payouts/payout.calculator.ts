// modules/payouts/payout.calculator.ts
// Calculates payout amounts from a scored leaderboard.

import type { ScoredEntry, PayoutStructure, PayoutCalculation } from "../../types/domain";
import { PAYOUT_STRUCTURE_V1 } from "../../lib/constants";

// Payout splits for top-3 (from constants)
const SPLITS = PAYOUT_STRUCTURE_V1.splits; // [0.6, 0.3, 0.1]

/**
 * Calculates the payout distribution for a resolved contest.
 *
 * Distribution rules:
 * - platformFee = prizePoolCents * platformFeePct (rounded down)
 * - distributablePool = prizePoolCents - platformFee
 * - Top 3 receive 60% / 30% / 10% of distributablePool
 * - If fewer than 3 unique paid ranks exist, the remaining split percentages
 *   are redistributed proportionally among the available ranks
 * - Entries tied at a paid rank split that rank's share equally (floor division;
 *   any remainder cent is discarded to avoid over-paying)
 *
 * @param scoredEntries  - Output of scoreEntries(), sorted by rank asc
 * @param prizePoolCents - Total prize pool for the contest
 * @param platformFeePct - e.g. 0.10 for 10%
 * @returns PayoutStructure with per-entry payout amounts
 */
export function calculatePayouts(
  scoredEntries: ScoredEntry[],
  prizePoolCents: number,
  platformFeePct: number
): PayoutStructure {
  const platformFeeCents = Math.floor(prizePoolCents * platformFeePct);
  const distributablePoolCents = prizePoolCents - platformFeeCents;

  // Determine how many distinct paid ranks exist (up to 3)
  const uniqueRanks = Array.from(new Set(scoredEntries.map((e) => e.rank))).sort(
    (a, b) => a - b
  );
  const paidRanks = uniqueRanks.slice(0, 3); // only top 3 ranks pay out
  const paidRankCount = paidRanks.length;

  // If fewer than 3 paid ranks available, redistribute splits proportionally
  let effectiveSplits: number[];
  if (paidRankCount === 0) {
    effectiveSplits = [];
  } else if (paidRankCount === 3) {
    effectiveSplits = SPLITS;
  } else {
    // Take the first N splits and re-normalise so they sum to 1.0
    const rawSplits = SPLITS.slice(0, paidRankCount);
    const total = rawSplits.reduce((a, b) => a + b, 0);
    effectiveSplits = rawSplits.map((s) => s / total);
  }

  const payouts: PayoutCalculation[] = [];

  for (let i = 0; i < paidRanks.length; i++) {
    const rank = paidRanks[i];
    const rankAmountCents = Math.floor(distributablePoolCents * effectiveSplits[i]);

    // Find all entries sharing this rank (tie scenario)
    const rankEntries = scoredEntries.filter((e) => e.rank === rank);
    const perEntryAmountCents = Math.floor(rankAmountCents / rankEntries.length);

    for (const e of rankEntries) {
      payouts.push({
        entryId: e.entryId,
        userId: e.userId,
        rank: e.rank,
        payoutAmountCents: perEntryAmountCents,
      });
    }
  }

  return {
    contestId: "", // STUB: caller should set contestId on the returned structure
    totalPrizePoolCents: prizePoolCents,
    platformFeeCents,
    distributablePoolCents,
    payouts,
  };
}
