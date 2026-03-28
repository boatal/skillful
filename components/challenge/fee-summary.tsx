import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

interface FeeSummaryProps {
  entryFeeCents: number;
  processingFeeCents?: number;
  className?: string;
}

export function FeeSummary({
  entryFeeCents,
  processingFeeCents = 0,
  className,
}: FeeSummaryProps) {
  const totalCents = entryFeeCents + processingFeeCents;

  const rows = [
    { label: "Entry Fee", amount: entryFeeCents },
    { label: "Processing", amount: processingFeeCents },
  ];

  return (
    <div
      className={cn(
        "bg-surface border border-border rounded-r12 overflow-hidden",
        className
      )}
    >
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={cn(
            "flex items-center justify-between px-4 py-3",
            i < rows.length - 1 && "border-b border-border"
          )}
        >
          <span className="font-sans text-sm text-ink3">{row.label}</span>
          <span className="font-mono text-sm text-ink">
            {formatCurrency(row.amount)}
          </span>
        </div>
      ))}
      {/* Total */}
      <div className="flex items-center justify-between px-4 py-3 bg-card border-t border-border">
        <span className="font-sans text-sm font-semibold text-ink">Total</span>
        <span className="font-mono text-sm font-semibold text-ink">
          {formatCurrency(totalCents)}
        </span>
      </div>
    </div>
  );
}
