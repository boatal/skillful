import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

interface WalletStatsProps {
  totalWonCents: number;
  totalEnteredCents: number;
  netPnlCents: number;
  className?: string;
}

export function WalletStats({
  totalWonCents,
  totalEnteredCents,
  netPnlCents,
  className,
}: WalletStatsProps) {
  const stats = [
    {
      label: "Total Won",
      value: formatCurrency(totalWonCents),
      valueClass: "text-up",
    },
    {
      label: "Total Entered",
      value: formatCurrency(totalEnteredCents),
      valueClass: "text-ink",
    },
    {
      label: "Net P&L",
      value: (netPnlCents >= 0 ? "+" : "") + formatCurrency(netPnlCents),
      valueClass: netPnlCents >= 0 ? "text-up" : "text-danger",
    },
  ];

  return (
    <div className={cn("grid grid-cols-3 gap-3", className)}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-r8 px-3 py-3 flex flex-col gap-0.5"
        >
          <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
            {stat.label}
          </span>
          <span className={cn("font-mono text-sm font-semibold tabular-nums", stat.valueClass)}>
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
