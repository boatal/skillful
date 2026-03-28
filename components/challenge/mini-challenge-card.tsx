import { cn } from "@/lib/utils";
import { MARKET_DISPLAY_NAMES } from "@/lib/constants";
import type { ContestDisplay } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/ui/countdown";

const MARKET_ICONS: Record<string, string> = {
  BTC_USD: "₿",
  ETH_USD: "Ξ",
  SOL_USD: "◎",
  AAPL: "AAPL",
  SPY: "SPY",
};

interface MiniChallengeCardProps {
  contest: ContestDisplay;
  onEnter?: (contestId: string) => void;
  className?: string;
}

export function MiniChallengeCard({
  contest,
  onEnter,
  className,
}: MiniChallengeCardProps) {
  const icon = MARKET_ICONS[contest.marketSymbol] ?? contest.marketSymbol.slice(0, 3);
  const marketName = MARKET_DISPLAY_NAMES[contest.marketSymbol] ?? contest.marketSymbol;

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-r12 px-4 py-3 flex flex-col gap-3",
        className
      )}
    >
      {/* Top row */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex-shrink-0 bg-accent2 text-accent font-mono font-semibold text-xs rounded-r8 flex items-center justify-center">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-sans font-semibold text-sm text-ink truncate">
            {contest.title}
          </div>
          <div className="font-sans text-xs text-ink3">{marketName}</div>
        </div>
        <Countdown targetDate={contest.locksAt} />
      </div>

      {/* Bottom stats row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide">Pool</div>
            <div className="font-mono text-xs font-medium text-up">
              {contest.prizePoolDisplay}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide">Fee</div>
            <div className="font-mono text-xs font-medium text-ink">
              {contest.entryFeeDisplay}
            </div>
          </div>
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
