import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

type MoneySize = "sm" | "md" | "lg";

interface MoneyDisplayProps {
  amount: number;
  signed?: boolean;
  size?: MoneySize;
  className?: string;
}

const sizeClasses: Record<MoneySize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-2xl",
};

export function MoneyDisplay({
  amount,
  signed = false,
  size = "md",
  className,
}: MoneyDisplayProps) {
  const isPositive = amount >= 0;
  const prefix = signed ? (isPositive ? "+" : "") : "";
  const colorClass = signed
    ? isPositive
      ? "text-up"
      : "text-ink2"
    : "text-ink";

  return (
    <span
      className={cn(
        "font-mono font-medium tabular-nums",
        sizeClasses[size],
        colorClass,
        className
      )}
    >
      {prefix}{formatCurrency(amount)}
    </span>
  );
}
