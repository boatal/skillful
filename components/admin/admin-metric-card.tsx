import { cn } from "@/lib/utils";

interface AdminMetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: "up" | "down" | "neutral";
  color?: "default" | "green" | "warn" | "danger";
}

const colorStyles: Record<
  NonNullable<AdminMetricCardProps["color"]>,
  { value: string; trend?: string }
> = {
  default: { value: "text-ink" },
  green: { value: "text-up" },
  warn: { value: "text-warn" },
  danger: { value: "text-danger" },
};

const trendIcons: Record<NonNullable<AdminMetricCardProps["trend"]>, string> = {
  up: "↑",
  down: "↓",
  neutral: "→",
};

const trendColors: Record<NonNullable<AdminMetricCardProps["trend"]>, string> = {
  up: "text-up",
  down: "text-danger",
  neutral: "text-ink3",
};

export function AdminMetricCard({
  label,
  value,
  subValue,
  trend,
  color = "default",
}: AdminMetricCardProps) {
  const { value: valueColor } = colorStyles[color];

  return (
    <div className="bg-card border border-border rounded-r12 p-4 flex flex-col gap-1.5">
      <p className="text-[11px] text-ink3 uppercase tracking-wide font-semibold">
        {label}
      </p>
      <div className="flex items-end gap-2">
        <p className={cn("font-mono text-2xl font-semibold leading-none", valueColor)}>
          {value}
        </p>
        {trend && (
          <span
            className={cn(
              "text-sm font-mono font-semibold leading-none mb-0.5",
              trendColors[trend]
            )}
          >
            {trendIcons[trend]}
          </span>
        )}
      </div>
      {subValue && (
        <p className="text-[11px] text-ink3">{subValue}</p>
      )}
    </div>
  );
}
