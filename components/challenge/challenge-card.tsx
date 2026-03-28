import { cn } from "@/lib/utils";
import { formatCurrency, getFillPercent, secondsUntil } from "@/lib/utils";
import { MARKET_DISPLAY_NAMES } from "@/lib/constants";
import type { ContestDisplay } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Countdown } from "@/components/ui/countdown";
import { StatCard } from "@/components/ui/stat-card";

// Market symbol → display icon mapping
const MARKET_ICONS: Record<string, string> = {
  BTC_USD: "₿",
  ETH_USD: "Ξ",
  SOL_USD: "◎",
  AAPL: "AAPL",
  SPY: "SPY",
};

// Placeholder avatar colors for participant dots
const DOT_COLORS = [
  "#5A67E8", "#0DAB61", "#C9931A", "#E83030",
  "#8B5CF6", "#1847F5", "#2D8B6E", "#C43F3F",
];

interface ChallengeCardProps {
  contest: ContestDisplay;
  onEnter?: (contestId: string) => void;
  className?: string;
}

export function ChallengeCard({ contest, onEnter, className }: ChallengeCardProps) {
  const fillPct = getFillPercent(contest.currentEntryCount, contest.capacity);
  const spotsLeft = contest.capacity ? contest.capacity - contest.currentEntryCount : null;
  const slotsDisplay = contest.capacity
    ? `${contest.currentEntryCount}/${contest.capacity}`
    : `${contest.currentEntryCount}`;

  const icon = MARKET_ICONS[contest.marketSymbol] ?? contest.marketSymbol.slice(0, 3);
  const marketName = MARKET_DISPLAY_NAMES[contest.marketSymbol] ?? contest.marketSymbol;

  // Show up to 5 participant avatar dots
  const dotCount = Math.min(contest.currentEntryCount, 5);

  return (
    <div
      className={cn(
        "relative bg-card border border-border rounded-r12 overflow-hidden",
        className
      )}
    >
      {/* FILLING FAST badge */}
      {contest.isHot && (
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-warn text-white text-[10px] font-sans font-semibold uppercase tracking-wide px-2 py-1 rounded-r4">
            FILLING FAST
          </span>
        </div>
      )}

      {/* Card top: icon + name + timer */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <div className="w-10 h-10 flex-shrink-0 bg-accent2 text-accent font-mono font-semibold text-sm rounded-r8 flex items-center justify-center">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-sans font-semibold text-sm text-ink leading-snug truncate pr-16">
            {contest.title}
          </div>
          <div className="font-sans text-xs text-ink3 mt-0.5">{marketName}</div>
        </div>
        <div className="absolute top-4 right-4 flex flex-col items-end gap-0.5">
          {!contest.isHot && (
            <Countdown targetDate={contest.locksAt} />
          )}
          {contest.isHot && (
            <Countdown targetDate={contest.locksAt} className="mt-7" />
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 px-4 pb-3">
        <StatCard
          label="Prize Pool"
          value={contest.prizePoolDisplay}
          valueClass="text-up"
        />
        <StatCard
          label="Entry Fee"
          value={contest.entryFeeDisplay}
        />
        <StatCard
          label="Players"
          value={slotsDisplay}
          valueClass={fillPct >= 70 ? "text-warn" : undefined}
        />
      </div>

      {/* Bottom: avatar dots + enter button */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
        {/* Participant avatar dots */}
        <div className="flex items-center -space-x-1.5">
          {Array.from({ length: dotCount }).map((_, i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full border-2 border-card flex items-center justify-center"
              style={{ backgroundColor: DOT_COLORS[i % DOT_COLORS.length] }}
            />
          ))}
          {spotsLeft !== null && spotsLeft > 0 && (
            <span className="ml-3 text-xs font-sans text-ink3">
              {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left
            </span>
          )}
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => onEnter?.(contest.id)}
        >
          Enter
        </Button>
      </div>
    </div>
  );
}
