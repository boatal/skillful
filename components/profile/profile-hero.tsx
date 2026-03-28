import { cn } from "@/lib/utils";
import { formatPercent, formatCurrency, formatGap } from "@/lib/utils";
import type { User } from "@/types/domain";
import type { ProfileStats } from "@/types/domain";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TierLevel } from "@/types/enums";

const TIER_LABELS: Record<TierLevel, string> = {
  [TierLevel.BRONZE]: "Bronze",
  [TierLevel.SILVER]: "Silver",
  [TierLevel.GOLD]: "Gold",
  [TierLevel.PLATINUM]: "Platinum",
};

interface ProfileHeroProps {
  user: Pick<User, "displayName" | "handle" | "avatarInitials" | "avatarColor">;
  stats: ProfileStats;
  className?: string;
}

export function ProfileHero({ user, stats, className }: ProfileHeroProps) {
  const statBoxes = [
    {
      label: "Win Rate",
      value: formatPercent(stats.winRate),
      valueClass: "text-up",
    },
    {
      label: "Avg Gap",
      value: formatGap(stats.avgAccuracyGapCents),
      valueClass: "text-ink2",
    },
    {
      label: "Net Earnings",
      value: formatCurrency(stats.netEarningsCents),
      valueClass: stats.netEarningsCents >= 0 ? "text-up" : "text-danger",
    },
    {
      label: "Global Rank",
      value: stats.globalRank ? `#${stats.globalRank}` : "—",
      valueClass: "text-white",
    },
  ];

  return (
    <div className={cn("bg-ink rounded-r16 px-6 py-6 flex flex-col gap-5", className)}>
      {/* Identity row */}
      <div className="flex items-center gap-4">
        <Avatar
          initials={user.avatarInitials}
          color={user.avatarColor}
          size="lg"
        />
        <div className="flex-1 min-w-0">
          <div className="font-serif text-xl font-semibold text-white leading-tight truncate">
            {user.displayName}
          </div>
          <div className="font-sans text-sm text-white/50 mt-0.5">
            @{user.handle}
          </div>
          <div className="mt-1.5">
            <Badge variant="tier">{TIER_LABELS[stats.tier]}</Badge>
          </div>
        </div>
      </div>

      {/* 2x2 stats grid */}
      <div className="grid grid-cols-2 gap-2">
        {statBoxes.map((box) => (
          <div
            key={box.label}
            className="bg-white/5 rounded-r8 px-3 py-2.5 flex flex-col gap-0.5"
          >
            <span className="text-[10px] font-sans uppercase tracking-wide text-white/40">
              {box.label}
            </span>
            <span
              className={cn(
                "font-mono text-sm font-semibold tabular-nums",
                box.valueClass
              )}
            >
              {box.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
