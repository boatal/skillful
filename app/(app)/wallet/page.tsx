import { SEED_TRANSACTIONS, SEED_PROFILE_STATS } from "@/lib/seed-data";
import { BalanceCard } from "@/components/wallet/balance-card";
import { WalletStats } from "@/components/wallet/wallet-stats";
import { TransactionList } from "@/components/wallet/transaction-list";
import type { Transaction } from "@/types/domain";
import { TransactionStatus } from "@/types/enums";

// Jordan's available balance
const JORDAN_BALANCE_CENTS = 12480;

// Hydrate seed transactions to proper Transaction shape
const transactions: Transaction[] = SEED_TRANSACTIONS.map((tx) => ({
  id: tx.id,
  userId: "user_jordan",
  category: tx.category,
  amountCents: tx.amountCents,
  status: tx.status as TransactionStatus,
  description: tx.description,
  contestId: tx.contestId,
  referenceId: null,
  createdAt: tx.createdAt,
}));

export default function WalletPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink leading-tight">Wallet</h1>
        <p className="font-sans text-sm text-ink3 mt-0.5">Manage your balance and transactions</p>
      </div>

      {/* Balance card */}
      <BalanceCard availableBalanceCents={JORDAN_BALANCE_CENTS} />

      {/* Stats */}
      <WalletStats
        totalWonCents={SEED_PROFILE_STATS.totalWonCents}
        totalEnteredCents={SEED_PROFILE_STATS.totalEnteredCents}
        netPnlCents={SEED_PROFILE_STATS.netEarningsCents}
      />

      {/* Transaction list */}
      <TransactionList transactions={transactions} />
    </div>
  );
}
