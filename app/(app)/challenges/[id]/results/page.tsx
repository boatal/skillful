import { use } from "react";
import Link from "next/link";
import { getOpenContests, SEED_LEADERBOARD, SEED_CHALLENGE_HISTORY } from "@/lib/seed-data";
import { ROUTES } from "@/lib/constants";
import { formatCurrency, formatGap, formatPercent } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ResultsPage({ params }: PageProps) {
  const { id } = use(params);

  const contests = getOpenContests();
  const rawContest = contests.find((c) => c.id === id) ?? contests[0];

  // Jordan's result — 2nd place
  const jordanRow = SEED_LEADERBOARD.find((r) => r.isCurrentUser);
  const rank = jordanRow?.rank ?? 2;
  const payout = 2240; // $22.40

  // Top winner
  const winner = SEED_LEADERBOARD[0];

  // Performance stats from history
  const myHistory = SEED_CHALLENGE_HISTORY[0];
  const winRate = 0.68;
  const percentile = 96;

  const rankLabel =
    rank === 1 ? "1st Place" :
    rank === 2 ? "2nd Place" :
    rank === 3 ? "3rd Place" :
    `#${rank} Place`;

  const rankEmoji =
    rank === 1 ? "🥇" :
    rank === 2 ? "🥈" :
    rank === 3 ? "🥉" :
    "🏅";

  return (
    <div className="flex flex-col gap-6 max-w-lg mx-auto">
      {/* Result hero */}
      <div className="bg-ink rounded-r16 px-6 py-8 flex flex-col items-center text-center gap-3">
        <div className="text-4xl mb-1">{rankEmoji}</div>
        <h1 className="font-serif text-3xl font-light text-white leading-tight">
          {rankLabel}
        </h1>
        <p className="font-sans text-sm text-white/50">
          {rawContest.title}
        </p>

        {/* Payout */}
        <div className="mt-4">
          <div className="text-[10px] font-sans text-white/40 uppercase tracking-widest mb-1">
            Payout
          </div>
          <div className="font-mono text-4xl font-semibold text-up tabular-nums">
            +{formatCurrency(payout)}
          </div>
        </div>
      </div>

      {/* Performance card */}
      <div className="bg-card border border-border rounded-r12 p-5">
        <h2 className="font-sans text-sm font-semibold text-ink mb-4">Your performance</h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-surface rounded-r8 px-3 py-3 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
              Accuracy Gap
            </span>
            <span className="font-mono text-sm font-semibold text-ink tabular-nums">
              {formatGap(myHistory.accuracyGapCents)}
            </span>
          </div>
          <div className="bg-surface rounded-r8 px-3 py-3 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
              Percentile
            </span>
            <span className="font-mono text-sm font-semibold text-up tabular-nums">
              Top {100 - percentile}%
            </span>
          </div>
          <div className="bg-surface rounded-r8 px-3 py-3 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
              Win Rate
            </span>
            <span className="font-mono text-sm font-semibold text-up tabular-nums">
              {formatPercent(winRate)}
            </span>
          </div>
        </div>
      </div>

      {/* Winner card */}
      <div className="bg-card border border-border rounded-r12 p-5">
        <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide mb-3 font-medium">
          Contest winner
        </div>
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-semibold text-white flex-shrink-0"
            style={{ backgroundColor: winner.avatarColor }}
          >
            {winner.avatarInitials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-sans text-sm font-semibold text-ink">{winner.displayName}</div>
            <div className="font-sans text-xs text-ink3">@{winner.handle}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-sm font-semibold text-up">
              +{formatCurrency(rawContest.prizePoolCents * 0.6 * 0.9)}
            </div>
            <div className="font-sans text-xs text-ink3">
              {formatGap(winner.accuracyGapCents ?? 0)} gap
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href={ROUTES.lobby}
          className="flex-1 inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm bg-accent text-white rounded-r12 py-4 hover:bg-accent3 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
        >
          Enter next challenge →
        </Link>
        <Link
          href={ROUTES.wallet}
          className="flex-1 inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm bg-transparent border border-border2 text-ink2 rounded-r12 py-4 hover:bg-surface transition-all duration-150"
        >
          View wallet
        </Link>
      </div>
    </div>
  );
}
