"use client";

import { PayoutStatus } from "@/types/enums";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils";

interface PayoutReviewRowProps {
  payoutId: string;
  user: {
    displayName: string;
    handle: string;
    avatarInitials: string;
    avatarColor: string;
  };
  contestTitle: string;
  rank: number;
  amountCents: number;
  status: PayoutStatus;
  onApprove?: (payoutId: string) => void;
  onHold?: (payoutId: string) => void;
}

const STATUS_STYLES: Partial<Record<PayoutStatus, string>> = {
  [PayoutStatus.CALCULATED]: "bg-accent2 text-accent border border-accent/20",
  [PayoutStatus.APPROVED]: "bg-up2 text-up border border-up/20",
  [PayoutStatus.PROCESSING]: "bg-warn2 text-warn border border-warn/20",
  [PayoutStatus.COMPLETED]: "bg-surface text-ink3 border border-border",
  [PayoutStatus.HELD]: "bg-danger2 text-danger border border-danger/20",
  [PayoutStatus.FAILED]: "bg-danger2 text-danger border border-danger/20",
  [PayoutStatus.PENDING]: "bg-surface text-ink3 border border-border",
};

const RANK_MEDAL: Record<number, string> = {
  1: "🥇",
  2: "🥈",
  3: "🥉",
};

export function PayoutReviewRow({
  payoutId,
  user,
  contestTitle,
  rank,
  amountCents,
  status,
  onApprove,
  onHold,
}: PayoutReviewRowProps) {
  const statusStyle = STATUS_STYLES[status] ?? "bg-surface text-ink3 border border-border";
  const canAct = status === PayoutStatus.CALCULATED;

  return (
    <div className="bg-card border border-border rounded-r12 px-4 py-3 flex items-center gap-4">
      {/* User */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <Avatar
          initials={user.avatarInitials}
          color={user.avatarColor}
          size="sm"
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink truncate">{user.displayName}</p>
          <p className="text-[11px] text-ink3 truncate">@{user.handle}</p>
        </div>
      </div>

      {/* Contest */}
      <div className="min-w-0 flex-[2] hidden sm:block">
        <p className="text-xs text-ink2 truncate">{contestTitle}</p>
      </div>

      {/* Rank */}
      <div className="flex items-center gap-1 w-14 flex-shrink-0">
        <span className="text-base leading-none">
          {RANK_MEDAL[rank] ?? `#${rank}`}
        </span>
        {!RANK_MEDAL[rank] && (
          <span className="text-sm font-mono text-ink2">#{rank}</span>
        )}
      </div>

      {/* Amount */}
      <div className="w-20 flex-shrink-0 text-right">
        <p className="font-mono text-base font-semibold text-up">
          {formatCurrency(amountCents)}
        </p>
        <p className="text-[10px] text-ink3 uppercase tracking-wide">payout</p>
      </div>

      {/* Status */}
      <div className="w-24 flex-shrink-0">
        <span
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-sans font-semibold",
            statusStyle
          )}
        >
          {status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {canAct ? (
          <>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onApprove?.(payoutId)}
            >
              Approve
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onHold?.(payoutId)}
            >
              Hold
            </Button>
          </>
        ) : (
          <span className="text-xs text-ink3 italic">No actions</span>
        )}
      </div>
    </div>
  );
}
