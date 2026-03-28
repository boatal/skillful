import { cn } from "@/lib/utils";
import { formatCurrency, formatPrediction } from "@/lib/utils";
import type { LeaderboardRow as LeaderboardRowType } from "@/types/domain";
import { Avatar } from "@/components/ui/avatar";

interface LeaderboardRowProps {
  row: LeaderboardRowType;
  marketSymbol: string;
  className?: string;
}

function getRankStyle(rank: number, isCurrentUser: boolean) {
  if (isCurrentUser) return "text-accent font-bold";
  if (rank === 1) return "text-gold font-bold";
  if (rank === 2) return "text-ink3 font-semibold";
  if (rank === 3) return "text-gold/70 font-semibold";
  return "text-ink3 font-medium";
}

function getGapLabel(gapCents: number | null): { label: string; classes: string } | null {
  if (gapCents === null) return null;
  if (gapCents < 5000) return { label: "Tight", classes: "bg-up2 text-up" };
  if (gapCents < 50000) return { label: "Mid", classes: "bg-warn2 text-warn" };
  return { label: "Loose", classes: "bg-surface text-ink3" };
}

export function LeaderboardRowItem({ row, marketSymbol, className }: LeaderboardRowProps) {
  const gapInfo = getGapLabel(row.accuracyGapCents);
  const rankStyle = getRankStyle(row.rank, row.isCurrentUser);

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 transition-colors",
        row.isCurrentUser ? "bg-accent2/60" : "hover:bg-surface",
        className
      )}
    >
      {/* Rank */}
      <div className={cn("w-6 text-sm text-center font-mono", rankStyle)}>
        {row.rank === 1 ? "🥇" : row.rank === 2 ? "🥈" : row.rank === 3 ? "🥉" : `#${row.rank}`}
      </div>

      {/* Avatar */}
      <Avatar
        initials={row.avatarInitials}
        color={row.avatarColor}
        size="sm"
      />

      {/* Name */}
      <div className="flex-1 min-w-0">
        <div
          className={cn(
            "font-sans text-sm truncate",
            row.isCurrentUser ? "text-accent font-semibold" : "text-ink font-medium"
          )}
        >
          {row.displayName}
        </div>
        <div className="font-sans text-xs text-ink3 truncate">@{row.handle}</div>
      </div>

      {/* Prediction */}
      <div className="font-mono text-sm text-ink text-right">
        {formatPrediction(row.predictionCents, marketSymbol)}
      </div>

      {/* Accuracy gap badge */}
      {gapInfo && (
        <span
          className={cn(
            "px-2 py-0.5 rounded-r4 text-[10px] font-sans font-semibold uppercase tracking-wide",
            gapInfo.classes
          )}
        >
          {gapInfo.label}
        </span>
      )}

      {/* Payout */}
      {row.payoutAmountCents !== null && (
        <div className="font-mono text-sm text-up font-medium w-16 text-right">
          {formatCurrency(row.payoutAmountCents)}
        </div>
      )}
    </div>
  );
}
