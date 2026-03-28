// modules/scoring/scoring.engine.ts
// Scoring engine for the v1_absolute_diff formula.
// Ranks entries by how close their prediction was to the official value.

import type { Entry, ScoredEntry } from "../../types/domain";

/**
 * Scores a list of entries against the official resolved value using
 * the absolute difference formula (v1_absolute_diff).
 *
 * Rules:
 * - accuracyGapCents = |predictionCents - officialValueCents|
 * - Entries are ranked ascending by gap (smallest gap = rank 1)
 * - Ties receive the same rank; the next rank number is skipped
 *   (e.g. two entries tied at rank 2 means no rank 3 is assigned)
 *
 * @param entries           - Array of Entry objects for a single contest
 * @param officialValueCents - Resolved official market value in cents
 * @returns Array of ScoredEntry sorted by rank ascending
 */
export function scoreEntries(
  entries: Entry[],
  officialValueCents: number
): ScoredEntry[] {
  if (entries.length === 0) return [];

  // Step 1: compute gap for each entry
  const withGap = entries.map((e) => ({
    entryId: e.id,
    userId: e.userId,
    predictionCents: e.predictionCents,
    accuracyGapCents: Math.abs(e.predictionCents - officialValueCents),
  }));

  // Step 2: sort by gap ascending (lower is better)
  withGap.sort((a, b) => a.accuracyGapCents - b.accuracyGapCents);

  // Step 3: assign ranks with tie handling
  // Entries sharing an identical gap get the same rank.
  // The rank after a group of N tied entries skips N-1 positions.
  const scored: ScoredEntry[] = [];
  let rank = 1;

  for (let i = 0; i < withGap.length; ) {
    const currentGap = withGap[i].accuracyGapCents;

    // Find all entries with the same gap
    let j = i;
    while (j < withGap.length && withGap[j].accuracyGapCents === currentGap) {
      j++;
    }

    const tieCount = j - i;
    const isTied = tieCount > 1;

    for (let k = i; k < j; k++) {
      scored.push({
        entryId: withGap[k].entryId,
        userId: withGap[k].userId,
        predictionCents: withGap[k].predictionCents,
        accuracyGapCents: withGap[k].accuracyGapCents,
        rank,
        isTied,
      });
    }

    // Advance rank by the size of the tied group
    rank += tieCount;
    i = j;
  }

  return scored;
}
