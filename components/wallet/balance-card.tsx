import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface BalanceCardProps {
  availableBalanceCents: number;
  onDeposit?: () => void;
  onWithdraw?: () => void;
  className?: string;
}

export function BalanceCard({
  availableBalanceCents,
  onDeposit,
  onWithdraw,
  className,
}: BalanceCardProps) {
  return (
    <div
      className={cn(
        "bg-ink rounded-r16 px-6 py-7 flex flex-col gap-5",
        className
      )}
    >
      <div>
        <div className="text-[11px] font-sans font-medium text-white/50 uppercase tracking-widest mb-2">
          Available Balance
        </div>
        <div className="font-mono text-4xl font-semibold text-white leading-none">
          {formatCurrency(availableBalanceCents)}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="md"
          onClick={onDeposit}
          className="flex-1"
        >
          Deposit
        </Button>
        <Button
          variant="ghost-dark"
          size="md"
          onClick={onWithdraw}
          className="flex-1"
        >
          Withdraw
        </Button>
      </div>
    </div>
  );
}
