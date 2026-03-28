import { cn } from "@/lib/utils";
import { MARKET_DISPLAY_NAMES } from "@/lib/constants";
import type { ContestDisplay } from "@/types/domain";
import { Countdown } from "@/components/ui/countdown";
import { StatCard } from "@/components/ui/stat-card";

const MARKET_ICONS: Record<string, string> = {
  BTC_USD: "₿",
  ETH_USD: "Ξ",
  SOL_USD: "◎",
  AAPL: "AAPL",
  SPY: "SPY",
};

interface ChallengeDetailCardProps {
  contest: ContestDisplay;
  currentPriceCents?: number;
  priceChangePct?: number;
  predictionValue?: string;
  onPredictionChange?: (value: string) => void;
  className?: string;
}

export function ChallengeDetailCard({
  contest,
  currentPriceCents,
  priceChangePct,
  predictionValue = "",
  onPredictionChange,
  className,
}: ChallengeDetailCardProps) {
  const icon = MARKET_ICONS[contest.marketSymbol] ?? contest.marketSymbol.slice(0, 3);
  const marketName = MARKET_DISPLAY_NAMES[contest.marketSymbol] ?? contest.marketSymbol;
  const priceDisplay = currentPriceCents
    ? `$${(currentPriceCents / 100).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    : null;
  const isPositiveChange = (priceChangePct ?? 0) >= 0;

  return (
    <div className={cn("bg-card border border-border rounded-r12", className)}>
      {/* Asset header */}
      <div className="flex items-center gap-3 p-5 border-b border-border">
        <div className="w-12 h-12 flex-shrink-0 bg-accent2 text-accent font-mono font-bold text-base rounded-r12 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <div className="font-sans font-semibold text-base text-ink">
            {contest.title}
          </div>
          <div className="font-sans text-sm text-ink3">{marketName}</div>
        </div>
      </div>

      {/* 2x2 detail grid */}
      <div className="grid grid-cols-2 gap-3 p-5 border-b border-border">
        <StatCard label="Prize Pool" value={contest.prizePoolDisplay} valueClass="text-up" />
        <StatCard label="Entry Fee" value={contest.entryFeeDisplay} />
        <StatCard
          label="Players"
          value={
            contest.capacity
              ? `${contest.currentEntryCount}/${contest.capacity}`
              : `${contest.currentEntryCount}`
          }
        />
        <div className="bg-surface rounded-r8 px-3 py-2.5 flex flex-col gap-0.5">
          <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
            Closes In
          </span>
          <Countdown targetDate={contest.locksAt} className="text-sm" />
        </div>
      </div>

      {/* Live price section */}
      {priceDisplay && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide mb-0.5">
              Current Price
            </div>
            <div className="font-mono text-xl font-semibold text-ink">
              {priceDisplay}
            </div>
          </div>
          {priceChangePct !== undefined && (
            <div
              className={cn(
                "font-mono text-sm font-medium",
                isPositiveChange ? "text-up" : "text-danger"
              )}
            >
              {isPositiveChange ? "+" : ""}
              {priceChangePct.toFixed(2)}%
            </div>
          )}
        </div>
      )}

      {/* Prediction input */}
      <div className="px-5 py-5">
        <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide mb-2">
          Your Price Prediction
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xl text-ink3">
            $
          </span>
          <input
            type="number"
            value={predictionValue}
            onChange={(e) => onPredictionChange?.(e.target.value)}
            placeholder="0.00"
            className={cn(
              "w-full bg-surface border border-border rounded-r12 pl-8 pr-4 py-4",
              "font-mono text-2xl font-semibold text-ink text-center",
              "placeholder:text-ink3/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
              "transition-colors"
            )}
          />
        </div>
        <p className="text-xs font-sans text-ink3 text-center mt-2">
          Enter your predicted closing price for {marketName}
        </p>
      </div>
    </div>
  );
}
