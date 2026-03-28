import { cn } from "@/lib/utils";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Transaction } from "@/types/domain";
import { TransactionCategory } from "@/types/enums";

const CATEGORY_ICONS: Record<TransactionCategory, string> = {
  [TransactionCategory.ENTRY_FEE]: "🎯",
  [TransactionCategory.PAYOUT_WIN]: "🏆",
  [TransactionCategory.DEPOSIT]: "💵",
  [TransactionCategory.WITHDRAWAL]: "🏦",
  [TransactionCategory.REFUND]: "↩️",
  [TransactionCategory.VOID_RETURN]: "🔄",
  [TransactionCategory.PLATFORM_FEE]: "📊",
  [TransactionCategory.ADJUSTMENT]: "⚙️",
};

const CATEGORY_LABELS: Record<TransactionCategory, string> = {
  [TransactionCategory.ENTRY_FEE]: "Entry Fee",
  [TransactionCategory.PAYOUT_WIN]: "Payout",
  [TransactionCategory.DEPOSIT]: "Deposit",
  [TransactionCategory.WITHDRAWAL]: "Withdrawal",
  [TransactionCategory.REFUND]: "Refund",
  [TransactionCategory.VOID_RETURN]: "Void Return",
  [TransactionCategory.PLATFORM_FEE]: "Platform Fee",
  [TransactionCategory.ADJUSTMENT]: "Adjustment",
};

interface TransactionListProps {
  transactions: Transaction[];
  onFilterClick?: () => void;
  className?: string;
}

export function TransactionList({
  transactions,
  onFilterClick,
  className,
}: TransactionListProps) {
  return (
    <div className={cn("bg-card border border-border rounded-r12 overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="font-sans text-sm font-semibold text-ink">
          Transaction History
        </span>
        {onFilterClick && (
          <button
            type="button"
            onClick={onFilterClick}
            className="text-xs font-sans font-medium text-accent hover:text-accent3 transition-colors"
          >
            Filter
          </button>
        )}
      </div>

      {/* Rows */}
      {transactions.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <p className="text-sm font-sans text-ink3">No transactions yet</p>
        </div>
      ) : (
        <div>
          {transactions.map((tx, i) => {
            const isCredit = tx.amountCents >= 0;
            return (
              <div
                key={tx.id}
                className={cn(
                  "flex items-center gap-3 px-4 py-3",
                  i < transactions.length - 1 && "border-b border-border"
                )}
              >
                {/* Icon */}
                <div className="w-8 h-8 flex items-center justify-center text-lg flex-shrink-0">
                  {CATEGORY_ICONS[tx.category]}
                </div>

                {/* Name + date */}
                <div className="flex-1 min-w-0">
                  <div className="font-sans text-sm font-medium text-ink truncate">
                    {tx.description || CATEGORY_LABELS[tx.category]}
                  </div>
                  <div className="font-sans text-xs text-ink3">
                    {formatDateTime(tx.createdAt)}
                  </div>
                </div>

                {/* Amount */}
                <div
                  className={cn(
                    "font-mono text-sm font-semibold tabular-nums text-right",
                    isCredit ? "text-up" : "text-ink2"
                  )}
                >
                  {isCredit ? "+" : ""}
                  {formatCurrency(tx.amountCents)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
