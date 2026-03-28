import { cn } from "@/lib/utils";
import { formatCurrency, formatGap } from "@/lib/utils";

interface MyPositionBannerProps {
  rank: number;
  predictionCents: number;
  gapCents: number;
  totalEntrants?: number;
  className?: string;
}

export function MyPositionBanner({
  rank,
  predictionCents,
  gapCents,
  totalEntrants,
  className,
}: MyPositionBannerProps) {
  return (
    <div
      className={cn(
        "bg-accent2 border-b-2 border-accent/30 px-4 py-3 flex items-center justify-between gap-4",
        className
      )}
    >
      {/* Rank */}
      <div className="flex flex-col items-center min-w-[48px]">
        <span className="text-[10px] font-sans text-accent/70 uppercase tracking-wide font-semibold mb-0.5">
          Your Rank
        </span>
        <span className="font-mono text-xl font-bold text-accent tabular-nums">
          #{rank}
          {totalEntrants && (
            <span className="text-xs font-medium text-ink3 ml-1">
              of {totalEntrants}
            </span>
          )}
        </span>
      </div>

      {/* Prediction */}
      <div className="flex flex-col items-center flex-1">
        <span className="text-[10px] font-sans text-accent/70 uppercase tracking-wide font-semibold mb-0.5">
          Your Prediction
        </span>
        <span className="font-mono text-sm font-semibold text-ink tabular-nums">
          {formatCurrency(predictionCents)}
        </span>
      </div>

      {/* Gap */}
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-sans text-accent/70 uppercase tracking-wide font-semibold mb-0.5">
          Current Gap
        </span>
        <span className="font-mono text-sm font-semibold text-warn tabular-nums">
          {formatGap(gapCents)}
        </span>
      </div>
    </div>
  );
}
