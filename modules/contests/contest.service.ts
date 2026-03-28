// modules/contests/contest.service.ts
// Contest domain service — reads/writes contest data and enforces lifecycle rules.

import { db } from "../../lib/db";
import { ContestStatus } from "../../types/enums";
import type { Contest } from "../../types/domain";
import { isValidTransition } from "./contest.state-machine";

// ── Local types ───────────────────────────────────────────────

/** Contest enriched with its full entry list (for leaderboard / results views). */
export interface ContestWithEntries extends Contest {
  entries: Array<{
    id: string;
    userId: string;
    predictionCents: number;
    rank: number | null;
    accuracyGapCents: number | null;
    payoutAmountCents: number | null;
    status: string;
    user: {
      id: string;
      displayName: string;
      handle: string;
      avatarInitials: string;
      avatarColor: string;
    };
  }>;
  currentEntryCount: number;
}

// ── Helpers ───────────────────────────────────────────────────

function mapContest(raw: {
  id: string;
  title: string;
  marketSymbol: string;
  contestType: string;
  entryFeeCents: number;
  prizePoolCents: number;
  platformFeePct: number;
  status: string;
  capacity: number | null;
  opensAt: Date;
  locksAt: Date;
  resolvesAt: Date;
  scoringFormulaVersion: string;
  officialDataSource: string;
  stateRestrictions: string[];
  metadata: unknown;
  createdAt: Date;
  updatedAt: Date;
  _count?: { entries: number };
}): Contest {
  return {
    id: raw.id,
    title: raw.title,
    marketSymbol: raw.marketSymbol as Contest["marketSymbol"],
    contestType: raw.contestType as Contest["contestType"],
    entryFeeCents: raw.entryFeeCents,
    prizePoolCents: raw.prizePoolCents,
    platformFeePct: raw.platformFeePct,
    status: raw.status as ContestStatus,
    capacity: raw.capacity,
    currentEntryCount: raw._count?.entries ?? 0,
    opensAt: raw.opensAt,
    locksAt: raw.locksAt,
    resolvesAt: raw.resolvesAt,
    scoringFormulaVersion: raw.scoringFormulaVersion,
    officialDataSource: raw.officialDataSource,
    stateRestrictions: raw.stateRestrictions,
    metadata: raw.metadata as Record<string, unknown>,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

// ── Service functions ─────────────────────────────────────────

/**
 * Returns all contests currently in OPEN status, ordered by locksAt ascending
 * so the most imminent contests appear first.
 */
export async function getOpenContests(): Promise<Contest[]> {
  const rows = await db.contest.findMany({
    where: { status: ContestStatus.OPEN },
    orderBy: { locksAt: "asc" },
    include: { _count: { select: { entries: true } } },
  });
  return rows.map(mapContest);
}

/**
 * Returns a single contest by id, or null if not found.
 */
export async function getContestById(id: string): Promise<Contest | null> {
  const row = await db.contest.findUnique({
    where: { id },
    include: { _count: { select: { entries: true } } },
  });
  if (!row) return null;
  return mapContest(row);
}

/**
 * Returns a contest with all its entries (including user details) for
 * leaderboard and results rendering.
 */
export async function getContestWithEntries(
  id: string
): Promise<ContestWithEntries | null> {
  const row = await db.contest.findUnique({
    where: { id },
    include: {
      _count: { select: { entries: true } },
      entries: {
        orderBy: { rank: "asc" },
        include: {
          user: {
            select: {
              id: true,
              displayName: true,
              handle: true,
              avatarInitials: true,
              avatarColor: true,
            },
          },
        },
      },
    },
  });
  if (!row) return null;

  const base = mapContest(row);
  return {
    ...base,
    currentEntryCount: row._count.entries,
    entries: row.entries.map((e) => ({
      id: e.id,
      userId: e.userId,
      predictionCents: e.predictionCents,
      rank: e.rank,
      accuracyGapCents: e.accuracyGapCents,
      payoutAmountCents: e.payoutAmountCents,
      status: e.status,
      user: e.user,
    })),
  };
}

/**
 * Transitions a contest to a new status after validating the move against
 * the state machine. Throws an Error if the transition is illegal.
 *
 * @param id        - Contest id
 * @param newStatus - Target ContestStatus
 * @param actorId   - Id of the operator/admin triggering the transition
 */
export async function transitionContestStatus(
  id: string,
  newStatus: ContestStatus,
  actorId: string
): Promise<void> {
  const contest = await db.contest.findUnique({ where: { id } });
  if (!contest) {
    throw new Error(`Contest not found: ${id}`);
  }

  const currentStatus = contest.status as ContestStatus;

  if (!isValidTransition(currentStatus, newStatus)) {
    throw new Error(
      `Invalid status transition for contest ${id}: ${currentStatus} → ${newStatus}`
    );
  }

  await db.contest.update({
    where: { id },
    data: { status: newStatus, updatedAt: new Date() },
  });

  // Write an audit log entry for the transition
  const actionMap: Partial<Record<ContestStatus, string>> = {
    [ContestStatus.OPEN]:      "CONTEST_OPENED",
    [ContestStatus.LOCKED]:    "CONTEST_LOCKED",
    [ContestStatus.RESOLVED]:  "CONTEST_RESOLVED",
    [ContestStatus.VOIDED]:    "CONTEST_VOIDED",
    [ContestStatus.CANCELED]:  "CONTEST_CANCELED",
  };
  const action = actionMap[newStatus] ?? "CONTEST_UPDATED";

  const actor = await db.user.findUnique({ where: { id: actorId } });

  await db.auditLog.create({
    data: {
      actorId,
      actorName: actor?.displayName ?? actorId,
      action,
      entityType: "CONTEST",
      entityId: id,
      details: { from: currentStatus, to: newStatus },
    },
  });
}
