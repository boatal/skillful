import { cn } from "@/lib/utils";
import { formatCurrency, formatGap, formatDateTime } from "@/lib/utils";
import { MARKET_DISPLAY_NAMES } from "@/lib/constants";
import type { ChallengeHistoryItem } from "@/types/domain";
import { MoneyDisplay } from "@/components/ui/money-display";

interface ChallengeHistoryItemProps {
  item: ChallengeHistoryItem;
  className?: string;
}

export function ChallengeHistoryItemCard({
  item,
  className,
}: ChallengeHistoryItemProps) {
  const isWin = item.outcome === "WIN";
  const marketName = MARKET_DISPLAY_NAMES[item.marketSymbol] ?? item.marketSymbol;
  const net = item.payoutAmountCents - item.entryFeeCents;

  return (
    <div
      className={cn(
        "flex items-center gap-3 py-3 border-b border-border last:border-b-0",
        className
      )}
    >
      {/* W/L badge */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
          "font-sans text-xs font-bold",
          isWin
            ? "bg-up2 text-up"
            : "bg-surface text-ink3"
        )}
      >
        {isWin ? "W" : "L"}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="font-sans text-sm font-medium text-ink truncate">
          {item.title}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-sans text-ink3">{marketName}</span>
          <span className="text-ink3 text-xs">·</span>
          <span className="text-xs font-sans text-ink3">
            {formatGap(item.accuracyGapCents)} gap
          </span>
          <span className="text-ink3 text-xs">·</span>
          <span className="text-xs font-sans text-ink3">
            #{item.rank} of {item.totalEntrants}
          </span>
        </div>
      </div>

      {/* Earnings */}
      <div className="text-right flex-shrink-0">
        <MoneyDisplay amount={net} signed size="sm" />
        <div className="text-[10px] font-sans text-ink3 mt-0.5">
          {formatDateTime(item.resolvedAt)}
        </div>
      </div>
    </div>
  );
}
