import { use } from "react";
import Link from "next/link";
import { getOpenContests, SEED_LEADERBOARD } from "@/lib/seed-data";
import { ROUTES } from "@/lib/constants";
import { formatCurrency, isHot } from "@/lib/utils";
import { LeaderboardList } from "@/components/leaderboard/leaderboard-list";
import { Countdown } from "@/components/ui/countdown";
import type { ContestDisplay } from "@/types/domain";

function toContestDisplay(c: ReturnType<typeof getOpenContests>[number]): ContestDisplay {
  const hot = isHot(c.currentEntryCount, c.capacity);
  return {
    ...c,
    contestType: "CLOSEST_PREDICTION" as any,
    platformFeePct: 0.1,
    opensAt: new Date(),
    scoringFormulaVersion: "v1_absolute_diff",
    stateRestrictions: [],
    metadata: {},
    createdAt: new Date(),
    updatedAt: new Date(),
    entryFeeDisplay: formatCurrency(c.entryFeeCents),
    prizePoolDisplay: formatCurrency(c.prizePoolCents),
    timeRemaining: "",
    isHot: hot,
  };
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LivePage({ params }: PageProps) {
  const { id } = use(params);

  const contests = getOpenContests();
  const rawContest = contests.find((c) => c.id === id) ?? contests[0];
  const contest = toContestDisplay(rawContest);

  const jordanRow = SEED_LEADERBOARD.find((r) => r.isCurrentUser);
  const myRank = jordanRow?.rank ?? 4;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            href={ROUTES.lobby}
            className="inline-flex items-center gap-1.5 font-sans text-xs text-ink3 hover:text-ink transition-colors mb-1"
          >
            ← Lobby
          </Link>
          <h1 className="font-serif text-2xl font-semibold text-ink leading-tight">
            {contest.title}
          </h1>
        </div>
        {/* LIVE badge */}
        <span className="inline-flex items-center gap-1.5 bg-danger2 border border-danger/20 text-danger font-sans text-xs font-semibold px-2.5 py-1 rounded-r4">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-danger" />
          </span>
          LIVE
        </span>
      </div>

      {/* Countdown block */}
      <div className="bg-ink rounded-r16 px-6 py-6 flex flex-col items-center gap-2">
        <span className="text-[10px] font-sans text-white/40 uppercase tracking-widest">
          Contest closes in
        </span>
        <Countdown
          targetDate={contest.locksAt}
          className="font-mono text-4xl font-semibold text-white tabular-nums"
        />
        <div className="flex items-center gap-4 mt-2">
          <div className="text-center">
            <div className="text-[10px] font-sans text-white/40 uppercase tracking-wide mb-0.5">Prize Pool</div>
            <div className="font-mono text-sm font-semibold text-up">{contest.prizePoolDisplay}</div>
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="text-center">
            <div className="text-[10px] font-sans text-white/40 uppercase tracking-wide mb-0.5">Players</div>
            <div className="font-mono text-sm font-semibold text-white">
              {contest.capacity
                ? `${contest.currentEntryCount}/${contest.capacity}`
                : contest.currentEntryCount}
            </div>
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="text-center">
            <div className="text-[10px] font-sans text-white/40 uppercase tracking-wide mb-0.5">Your Rank</div>
            <div className="font-mono text-sm font-semibold text-accent">#{myRank}</div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div>
        <h2 className="font-sans text-sm font-semibold text-ink mb-3">
          Leaderboard
        </h2>
        <LeaderboardList
          rows={SEED_LEADERBOARD}
          marketSymbol={contest.marketSymbol}
        />
      </div>

      {/* Results link */}
      <div className="flex justify-center">
        <Link
          href={ROUTES.challengeResults(contest.id)}
          className="font-sans text-sm text-accent hover:text-accent3 transition-colors"
        >
          Preview results →
        </Link>
      </div>
    </div>
  );
}
