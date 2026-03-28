"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getOpenContests } from "@/lib/seed-data";
import { ROUTES } from "@/lib/constants";
import { formatCurrency, isHot } from "@/lib/utils";
import { ChallengeDetailCard } from "@/components/challenge/challenge-detail-card";
import { EntryForm } from "@/components/challenge/entry-form";
import type { ContestDisplay } from "@/types/domain";

// Mock Jordan's wallet balance
const JORDAN_BALANCE_CENTS = 12480;

// Mock current price for BTC (≈ $67,450)
const MOCK_PRICES: Record<string, number> = {
  BTC_USD: 6745000,   // $67,450.00
  ETH_USD: 355000,    // $3,550.00
  AAPL: 19750,        // $197.50
  SOL_USD: 16800,     // $168.00
  SPY: 54200,         // $542.00
};

const MOCK_PRICE_CHANGES: Record<string, number> = {
  BTC_USD: 1.24,
  ETH_USD: -0.87,
  AAPL: 0.43,
  SOL_USD: 2.15,
  SPY: 0.31,
};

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

export default function ChallengePage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const contests = getOpenContests();
  const rawContest = contests.find((c) => c.id === id) ?? contests[0];
  const contest = toContestDisplay(rawContest);

  const currentPriceCents = MOCK_PRICES[contest.marketSymbol] ?? 0;
  const priceChangePct = MOCK_PRICE_CHANGES[contest.marketSymbol] ?? 0;

  function handleSubmit(predictionCents: number) {
    router.push(ROUTES.challengeLive(contest.id));
  }

  return (
    <div className="flex flex-col gap-6 max-w-lg mx-auto">
      {/* Back button */}
      <div>
        <Link
          href={ROUTES.lobby}
          className="inline-flex items-center gap-1.5 font-sans text-sm text-ink3 hover:text-ink transition-colors"
        >
          ← Back to lobby
        </Link>
      </div>

      {/* Detail card */}
      <ChallengeDetailCard
        contest={contest}
        currentPriceCents={currentPriceCents}
        priceChangePct={priceChangePct}
      />

      {/* Entry form */}
      <EntryForm
        entryFeeCents={contest.entryFeeCents}
        walletBalanceCents={JORDAN_BALANCE_CENTS}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
