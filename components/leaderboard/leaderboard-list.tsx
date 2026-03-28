import { cn } from "@/lib/utils";
import { formatPrediction, formatGap } from "@/lib/utils";
import type { LeaderboardRow } from "@/types/domain";
import { LeaderboardRowItem } from "./leaderboard-row";

interface LeaderboardListProps {
  rows: LeaderboardRow[];
  marketSymbol: string;
  /** Number of top rows to always show */
  topCount?: number;
  /** Number of bottom rows to always show */
  bottomCount?: number;
  className?: string;
}

export function LeaderboardList({
  rows,
  marketSymbol,
  topCount = 5,
  bottomCount = 3,
  className,
}: LeaderboardListProps) {
  if (rows.length === 0) return null;

  const currentUserRow = rows.find((r) => r.isCurrentUser);
  const topRows = rows.slice(0, topCount);
  const bottomRows = rows.length > topCount + bottomCount
    ? rows.slice(rows.length - bottomCount)
    : [];
  const hiddenCount =
    rows.length > topCount + bottomCount
      ? rows.length - topCount - bottomCount
      : 0;

  return (
    <div className={cn("bg-card border border-border rounded-r12 overflow-hidden", className)}>
      {/* My position banner */}
      {currentUserRow && (
        <div className="flex items-center justify-between px-4 py-3 bg-accent2 border-b border-accent/20">
          <div>
            <div className="text-[10px] font-sans text-accent uppercase tracking-wide font-semibold mb-0.5">
              Your Position
            </div>
            <div className="font-sans text-sm font-semibold text-accent">
              #{currentUserRow.rank} of {rows.length}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-sans text-accent/70 uppercase tracking-wide mb-0.5">
              Your Prediction
            </div>
            <div className="font-mono text-sm font-medium text-ink">
              {formatPrediction(currentUserRow.predictionCents, marketSymbol)}
            </div>
          </div>
          {currentUserRow.accuracyGapCents !== null && (
            <div className="text-right">
              <div className="text-[10px] font-sans text-accent/70 uppercase tracking-wide mb-0.5">
                Gap
              </div>
              <div className="font-mono text-sm font-medium text-ink">
                {formatGap(currentUserRow.accuracyGapCents)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Top rows */}
      <div>
        {topRows.map((row, i) => (
          <div key={row.userId}>
            <LeaderboardRowItem row={row} marketSymbol={marketSymbol} />
            {i < topRows.length - 1 && (
              <div className="border-b border-border mx-4" />
            )}
          </div>
        ))}
      </div>

      {/* Hidden rows separator */}
      {hiddenCount > 0 && (
        <div className="flex items-center justify-center py-3 border-t border-b border-border bg-surface">
          <span className="text-xs font-sans text-ink3">
            {hiddenCount} more participant{hiddenCount !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* Bottom rows */}
      {bottomRows.length > 0 && (
        <div>
          {bottomRows.map((row, i) => (
            <div key={row.userId}>
              <LeaderboardRowItem row={row} marketSymbol={marketSymbol} />
              {i < bottomRows.length - 1 && (
                <div className="border-b border-border mx-4" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
