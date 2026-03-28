// modules/users/user.service.ts
// User domain service — profile lookups, stats aggregation, challenge history.

import { db } from "../../lib/db";
import { TierLevel, TransactionCategory } from "../../types/enums";
import type {
  User,
  ProfileStats,
  ChallengeHistoryItem,
  AccuracyByMarket,
} from "../../types/domain";
import { TIER_THRESHOLDS } from "../../lib/constants";

// ── Helpers ───────────────────────────────────────────────────

function mapUser(raw: {
  id: string;
  email: string;
  displayName: string;
  handle: string;
  avatarInitials: string;
  avatarColor: string;
  role: string;
  accountStatus: string;
  verificationStatus: string;
  riskStatus: string;
  jurisdiction: string | null;
  createdAt: Date;
  updatedAt: Date;
}): User {
  return {
    id: raw.id,
    email: raw.email,
    displayName: raw.displayName,
    handle: raw.handle,
    avatarInitials: raw.avatarInitials,
    avatarColor: raw.avatarColor,
    role: raw.role as User["role"],
    accountStatus: raw.accountStatus as User["accountStatus"],
    verificationStatus: raw.verificationStatus as User["verificationStatus"],
    riskStatus: raw.riskStatus as User["riskStatus"],
    jurisdiction: raw.jurisdiction,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

function deriveTier(netEarningsCents: number): TierLevel {
  if (netEarningsCents >= TIER_THRESHOLDS.PLATINUM) return TierLevel.PLATINUM;
  if (netEarningsCents >= TIER_THRESHOLDS.GOLD)     return TierLevel.GOLD;
  if (netEarningsCents >= TIER_THRESHOLDS.SILVER)   return TierLevel.SILVER;
  return TierLevel.BRONZE;
}

// ── Service functions ─────────────────────────────────────────

/**
 * Returns a User by id, or null if not found.
 */
export async function getUserById(id: string): Promise<User | null> {
  const row = await db.user.findUnique({ where: { id } });
  if (!row) return null;
  return mapUser(row);
}

/**
 * Returns a User by their unique handle (e.g. "jordanm"), or null if not found.
 */
export async function getUserByHandle(handle: string): Promise<User | null> {
  const row = await db.user.findUnique({ where: { handle } });
  if (!row) return null;
  return mapUser(row);
}

/**
 * Computes aggregated profile statistics for a user from their entries
 * and transaction records.
 *
 * - winRate:            fraction of scored/paid entries where payout > entry fee
 * - avgAccuracyGapCents: mean |prediction - official| across resolved entries
 * - netEarningsCents:   sum of PAYOUT_WIN credits minus sum of ENTRY_FEE debits
 * - tier:               derived from net earnings against TIER_THRESHOLDS
 * - globalRank:         STUB — returns null until a global ranking job exists
 */
export async function getProfileStats(userId: string): Promise<ProfileStats> {
  // Fetch all resolved entries for this user
  const entries = await db.entry.findMany({
    where: {
      userId,
      status: { in: ["SCORED", "PAID"] },
    },
    include: {
      contest: {
        select: { entryFeeCents: true, marketSymbol: true },
      },
    },
  });

  // Fetch financial transactions for net earnings
  const transactions = await db.transaction.findMany({
    where: {
      userId,
      status: "COMPLETED",
      category: { in: [TransactionCategory.PAYOUT_WIN, TransactionCategory.ENTRY_FEE] },
    },
  });

  const totalWonCents = transactions
    .filter((t) => t.category === TransactionCategory.PAYOUT_WIN)
    .reduce((sum, t) => sum + t.amountCents, 0);

  const totalEnteredCents = transactions
    .filter((t) => t.category === TransactionCategory.ENTRY_FEE)
    .reduce((sum, t) => sum + Math.abs(t.amountCents), 0);

  const netEarningsCents = totalWonCents - totalEnteredCents;

  // Win rate: entries where payout > entry fee
  const paidEntries = entries.filter((e) => e.status === "PAID");
  const winCount = paidEntries.filter(
    (e) => (e.payoutAmountCents ?? 0) > e.contest.entryFeeCents
  ).length;
  const winRate = entries.length > 0 ? winCount / entries.length : 0;

  // Average accuracy gap
  const gappedEntries = entries.filter((e) => e.accuracyGapCents !== null);
  const avgAccuracyGapCents =
    gappedEntries.length > 0
      ? Math.round(
          gappedEntries.reduce((sum, e) => sum + (e.accuracyGapCents ?? 0), 0) /
            gappedEntries.length
        )
      : 0;

  // Accuracy breakdown by market
  const marketMap = new Map<string, { wins: number; total: number }>();
  for (const e of entries) {
    const sym = e.contest.marketSymbol;
    const bucket = marketMap.get(sym) ?? { wins: 0, total: 0 };
    bucket.total += 1;
    if (e.status === "PAID" && (e.payoutAmountCents ?? 0) > e.contest.entryFeeCents) {
      bucket.wins += 1;
    }
    marketMap.set(sym, bucket);
  }

  const accuracyByMarket: AccuracyByMarket[] = Array.from(marketMap.entries()).map(
    ([sym, data]) => ({
      marketSymbol: sym as AccuracyByMarket["marketSymbol"],
      winRate: data.total > 0 ? data.wins / data.total : 0,
      challengeCount: data.total,
    })
  );

  // STUB: globalRank — not yet implemented; requires a scheduled ranking job
  const globalRank: number | null = null; // STUB

  return {
    userId,
    winRate,
    avgAccuracyGapCents,
    netEarningsCents,
    totalEnteredCents,
    totalWonCents,
    challengeCount: entries.length,
    globalRank,
    tier: deriveTier(netEarningsCents),
    accuracyByMarket,
  };
}

/**
 * Returns the resolved challenge history for a user, ordered most recent first.
 * Only includes entries in SCORED or PAID status attached to RESOLVED contests.
 */
export async function getChallengeHistory(
  userId: string
): Promise<ChallengeHistoryItem[]> {
  const entries = await db.entry.findMany({
    where: {
      userId,
      status: { in: ["SCORED", "PAID"] },
      contest: { status: "RESOLVED" },
    },
    orderBy: { createdAt: "desc" },
    include: {
      contest: {
        select: {
          id: true,
          title: true,
          marketSymbol: true,
          entryFeeCents: true,
          resolution: { select: { resolvedAt: true } },
          _count: { select: { entries: true } },
        },
      },
    },
  });

  return entries.map((e): ChallengeHistoryItem => {
    const payout = e.payoutAmountCents ?? 0;
    const fee = e.contest.entryFeeCents;
    return {
      contestId: e.contestId,
      title: e.contest.title,
      marketSymbol: e.contest.marketSymbol as ChallengeHistoryItem["marketSymbol"],
      resolvedAt: e.contest.resolution?.resolvedAt ?? e.updatedAt,
      rank: e.rank ?? 0,
      totalEntrants: e.contest._count.entries,
      accuracyGapCents: e.accuracyGapCents ?? 0,
      payoutAmountCents: payout,
      entryFeeCents: fee,
      outcome: payout > fee ? "WIN" : "LOSS",
    };
  });
}
