"use client";

import { useState } from "react";
import { getOpenContests } from "@/lib/seed-data";
import { ROUTES } from "@/lib/constants";
import { formatCurrency, isHot } from "@/lib/utils";
import { ChallengeCard } from "@/components/challenge/challenge-card";
import { Chip } from "@/components/ui/chip";
import type { ContestDisplay } from "@/types/domain";
import { useRouter } from "next/navigation";

type FilterChip = "All" | "Crypto" | "Stocks" | "$1 entry" | "$2 entry" | "$5 entry";
type SortOption = "ending-soon" | "prize-pool" | "most-players";

const CRYPTO_SYMBOLS = ["BTC_USD", "ETH_USD", "SOL_USD"];
const STOCK_SYMBOLS = ["AAPL", "SPY"];

function toContestDisplay(c: ReturnType<typeof getOpenContests>[number]): ContestDisplay {
  const hot = isHot(c.currentEntryCount, c.capacity);
  const locksAtSecs = Math.max(0, Math.floor((c.locksAt.getTime() - Date.now()) / 1000));
  const hours = Math.floor(locksAtSecs / 3600);
  const mins = Math.floor((locksAtSecs % 3600) / 60);
  const secs = locksAtSecs % 60;
  const timeRemaining = hours > 0
    ? `${hours}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
    : `${mins}:${String(secs).padStart(2, "0")}`;

  return {
    ...c,
    contestType: "CLOSEST_PREDICTION" as any,
    platformFeePct: 0.1,
    opensAt: new Date(),
    resolvesAt: c.resolvesAt,
    scoringFormulaVersion: "v1_absolute_diff",
    stateRestrictions: [],
    metadata: {},
    createdAt: new Date(),
    updatedAt: new Date(),
    entryFeeDisplay: formatCurrency(c.entryFeeCents),
    prizePoolDisplay: formatCurrency(c.prizePoolCents),
    timeRemaining,
    isHot: hot,
  };
}

export default function LobbyPage() {
  const router = useRouter();
  const rawContests = getOpenContests();
  const [activeFilter, setActiveFilter] = useState<FilterChip>("All");
  const [sortOption, setSortOption] = useState<SortOption>("ending-soon");

  const filterChips: FilterChip[] = ["All", "Crypto", "Stocks", "$1 entry", "$2 entry", "$5 entry"];

  function filterContests(contests: typeof rawContests) {
    return contests.filter((c) => {
      if (activeFilter === "All") return true;
      if (activeFilter === "Crypto") return CRYPTO_SYMBOLS.includes(c.marketSymbol);
      if (activeFilter === "Stocks") return STOCK_SYMBOLS.includes(c.marketSymbol);
      if (activeFilter === "$1 entry") return c.entryFeeCents === 100;
      if (activeFilter === "$2 entry") return c.entryFeeCents === 200;
      if (activeFilter === "$5 entry") return c.entryFeeCents === 500;
      return true;
    });
  }

  function sortContests(contests: typeof rawContests) {
    return [...contests].sort((a, b) => {
      if (sortOption === "ending-soon") {
        return a.locksAt.getTime() - b.locksAt.getTime();
      }
      if (sortOption === "prize-pool") {
        return b.prizePoolCents - a.prizePoolCents;
      }
      if (sortOption === "most-players") {
        return b.currentEntryCount - a.currentEntryCount;
      }
      return 0;
    });
  }

  const displayContests = sortContests(filterContests(rawContests)).map(toContestDisplay);

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-sans font-medium text-ink3 uppercase tracking-wide">
            Good afternoon, Jordan
          </span>
          <h1 className="font-serif text-3xl font-semibold text-ink leading-tight">
            Open Challenges
          </h1>
        </div>
      </div>

      {/* Filter + sort row */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap flex-1">
          {filterChips.map((chip) => (
            <Chip
              key={chip}
              label={chip}
              active={activeFilter === chip}
              onClick={() => setActiveFilter(chip)}
            />
          ))}
        </div>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value as SortOption)}
          className="ml-auto font-sans text-xs text-ink3 border border-border rounded-r8 bg-card px-3 py-1.5 cursor-pointer focus:outline-none focus:border-accent"
        >
          <option value="ending-soon">Ending soon</option>
          <option value="prize-pool">Prize pool</option>
          <option value="most-players">Most players</option>
        </select>
      </div>

      {/* Challenge cards */}
      {displayContests.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="font-sans text-sm text-ink3">
            No challenges match your filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayContests.map((contest) => (
            <ChallengeCard
              key={contest.id}
              contest={contest}
              onEnter={(id) => router.push(ROUTES.challenge(id))}
            />
          ))}
        </div>
      )}
    </div>
  );
}
