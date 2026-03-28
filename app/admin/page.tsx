import Link from "next/link";
import { AdminMetricCard } from "@/components/admin/admin-metric-card";
import { AdminTable, Column } from "@/components/admin/admin-table";
import { StatusPill } from "@/components/ui/status-pill";
import { ContestStatus, TransactionCategory, TransactionStatus } from "@/types/enums";
import { formatCurrency, formatDateTime } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedContest {
  id: string;
  title: string;
  market: string;
  status: ContestStatus;
  entries: number;
  capacity: number | null;
  prizePoolCents: number;
  entryFeeCents: number;
}

const RECENT_CONTESTS: SeedContest[] = [
  {
    id: "c1",
    title: "BTC Friday Close",
    market: "BTC_USD",
    status: ContestStatus.OPEN,
    entries: 38,
    capacity: 100,
    prizePoolCents: 190 * 100,
    entryFeeCents: 500,
  },
  {
    id: "c2",
    title: "ETH Weekly Prediction",
    market: "ETH_USD",
    status: ContestStatus.OPEN,
    entries: 22,
    capacity: 50,
    prizePoolCents: 110 * 100,
    entryFeeCents: 500,
  },
  {
    id: "c3",
    title: "AAPL Earnings Day",
    market: "AAPL",
    status: ContestStatus.OPEN,
    entries: 61,
    capacity: 100,
    prizePoolCents: 122 * 100,
    entryFeeCents: 200,
  },
  {
    id: "c4",
    title: "SOL Weekend Sprint",
    market: "SOL_USD",
    status: ContestStatus.RESOLVED,
    entries: 47,
    capacity: 100,
    prizePoolCents: 94 * 100,
    entryFeeCents: 200,
  },
  {
    id: "c5",
    title: "SPY Monthly Close",
    market: "SPY",
    status: ContestStatus.RESOLVED,
    entries: 83,
    capacity: 100,
    prizePoolCents: 166 * 100,
    entryFeeCents: 200,
  },
];

interface SeedTransaction {
  id: string;
  user: string;
  type: TransactionCategory;
  amountCents: number;
  status: TransactionStatus;
  contest: string | null;
  createdAt: Date;
}

const RECENT_TRANSACTIONS: SeedTransaction[] = [
  { id: "tx001", user: "Jordan M.", type: TransactionCategory.PAYOUT_WIN, amountCents: 5040, status: TransactionStatus.COMPLETED, contest: "SPY Monthly Close", createdAt: new Date("2026-03-27T09:14:00Z") },
  { id: "tx002", user: "Riley K.", type: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "BTC Friday Close", createdAt: new Date("2026-03-27T09:01:00Z") },
  { id: "tx003", user: "Alex B.", type: TransactionCategory.DEPOSIT, amountCents: 5000, status: TransactionStatus.COMPLETED, contest: null, createdAt: new Date("2026-03-27T08:50:00Z") },
  { id: "tx004", user: "Sam T.", type: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "ETH Weekly Prediction", createdAt: new Date("2026-03-27T08:44:00Z") },
  { id: "tx005", user: "Chris L.", type: TransactionCategory.REFUND, amountCents: 500, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-27T08:30:00Z") },
  { id: "tx006", user: "Dana P.", type: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "BTC Friday Close", createdAt: new Date("2026-03-27T08:15:00Z") },
  { id: "tx007", user: "Morgan H.", type: TransactionCategory.PAYOUT_WIN, amountCents: 2520, status: TransactionStatus.COMPLETED, contest: "SPY Monthly Close", createdAt: new Date("2026-03-27T08:00:00Z") },
  { id: "tx008", user: "Jordan M.", type: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "AAPL Earnings Day", createdAt: new Date("2026-03-26T22:00:00Z") },
  { id: "tx009", user: "Taylor W.", type: TransactionCategory.WITHDRAWAL, amountCents: -10000, status: TransactionStatus.PENDING, contest: null, createdAt: new Date("2026-03-26T21:30:00Z") },
  { id: "tx010", user: "Riley K.", type: TransactionCategory.PAYOUT_WIN, amountCents: 840, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-26T20:00:00Z") },
];

// ── Column defs ────────────────────────────────────────────────

const CONTEST_COLS: Column<SeedContest>[] = [
  {
    key: "title",
    label: "Title",
    render: (row) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/contests/${row.id}`}
          className="text-sm font-medium text-ink hover:text-accent transition-colors"
        >
          {row.title}
        </Link>
        <span className="text-[10px] font-mono bg-surface border border-border text-ink3 px-1.5 py-0.5 rounded-r4">
          {row.market}
        </span>
      </div>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => <StatusPill status={row.status} />,
  },
  {
    key: "entries",
    label: "Entries",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">
        {row.entries}{row.capacity ? `/${row.capacity}` : ""}
      </span>
    ),
  },
  {
    key: "prizePoolCents",
    label: "Prize Pool",
    render: (row) => (
      <span className="font-mono text-sm text-up">{formatCurrency(row.prizePoolCents)}</span>
    ),
  },
  {
    key: "entryFeeCents",
    label: "Entry Fee",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">{formatCurrency(row.entryFeeCents)}</span>
    ),
  },
  {
    key: "id",
    label: "Actions",
    render: (row) => (
      <Link
        href={`/admin/contests/${row.id}`}
        className="text-xs text-accent hover:underline font-medium"
      >
        View
      </Link>
    ),
  },
];

const TX_CATEGORY_STYLES: Record<TransactionCategory, string> = {
  [TransactionCategory.ENTRY_FEE]: "bg-accent2 text-accent border border-accent/20",
  [TransactionCategory.PAYOUT_WIN]: "bg-up2 text-up border border-up/20",
  [TransactionCategory.DEPOSIT]: "bg-up2 text-up border border-up/20",
  [TransactionCategory.WITHDRAWAL]: "bg-warn2 text-warn border border-warn/20",
  [TransactionCategory.REFUND]: "bg-surface text-ink3 border border-border",
  [TransactionCategory.VOID_RETURN]: "bg-surface text-ink3 border border-border",
  [TransactionCategory.PLATFORM_FEE]: "bg-danger2 text-danger border border-danger/20",
  [TransactionCategory.ADJUSTMENT]: "bg-surface text-ink3 border border-border",
};

const TX_CATEGORY_LABELS: Record<TransactionCategory, string> = {
  [TransactionCategory.ENTRY_FEE]: "Entry Fee",
  [TransactionCategory.PAYOUT_WIN]: "Payout",
  [TransactionCategory.DEPOSIT]: "Deposit",
  [TransactionCategory.WITHDRAWAL]: "Withdrawal",
  [TransactionCategory.REFUND]: "Refund",
  [TransactionCategory.VOID_RETURN]: "Void Return",
  [TransactionCategory.PLATFORM_FEE]: "Platform Fee",
  [TransactionCategory.ADJUSTMENT]: "Adjustment",
};

const TX_STATUS_STYLES: Record<TransactionStatus, string> = {
  [TransactionStatus.COMPLETED]: "bg-up2 text-up border border-up/20",
  [TransactionStatus.PENDING]: "bg-warn2 text-warn border border-warn/20",
  [TransactionStatus.FAILED]: "bg-danger2 text-danger border border-danger/20",
  [TransactionStatus.REVERSED]: "bg-surface text-ink3 border border-border",
};

const TX_COLS: Column<SeedTransaction>[] = [
  {
    key: "user",
    label: "User",
    render: (row) => <span className="text-sm text-ink">{row.user}</span>,
  },
  {
    key: "type",
    label: "Type",
    render: (row) => (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold ${TX_CATEGORY_STYLES[row.type]}`}
      >
        {TX_CATEGORY_LABELS[row.type]}
      </span>
    ),
  },
  {
    key: "amountCents",
    label: "Amount",
    render: (row) => (
      <span
        className={`font-mono text-sm font-semibold ${row.amountCents >= 0 ? "text-up" : "text-danger"}`}
      >
        {row.amountCents >= 0 ? "+" : ""}{formatCurrency(row.amountCents)}
      </span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold ${TX_STATUS_STYLES[row.status]}`}
      >
        {row.status}
      </span>
    ),
  },
  {
    key: "contest",
    label: "Contest",
    render: (row) => (
      <span className="text-xs text-ink3">{row.contest ?? "—"}</span>
    ),
  },
  {
    key: "createdAt",
    label: "Time",
    render: (row) => (
      <span className="text-xs font-mono text-ink3">{formatDateTime(row.createdAt)}</span>
    ),
  },
];

// ── Page ───────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-ink">Platform Overview</h1>
        <p className="text-sm text-ink3 mt-1">Real-time operational snapshot</p>
      </div>

      {/* Metric rows */}
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <AdminMetricCard
            label="Total Users"
            value="24,412"
            subValue="All registered accounts"
            trend="up"
          />
          <AdminMetricCard
            label="Active Today"
            value="384"
            subValue="Unique sessions today"
            trend="up"
            color="green"
          />
          <AdminMetricCard
            label="Open Contests"
            value="3"
            subValue="Accepting entries now"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <AdminMetricCard
            label="Total Prize Pool"
            value="$11,400"
            subValue="Across all active contests"
            color="green"
          />
          <AdminMetricCard
            label="Pending Payouts"
            value="$2,640"
            subValue="Awaiting approval"
            color="warn"
            trend="neutral"
          />
          <AdminMetricCard
            label="Revenue Today"
            value="$184"
            subValue="Platform fees collected"
            trend="up"
            color="green"
          />
        </div>
      </div>

      {/* Recent contests */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink uppercase tracking-wide">
            Recent Contests
          </h2>
          <Link
            href="/admin/contests"
            className="text-xs text-accent hover:underline font-medium"
          >
            View all
          </Link>
        </div>
        <AdminTable columns={CONTEST_COLS} data={RECENT_CONTESTS} />
      </section>

      {/* Recent transactions */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink uppercase tracking-wide">
            Recent Transactions
          </h2>
          <Link
            href="/admin/transactions"
            className="text-xs text-accent hover:underline font-medium"
          >
            View all
          </Link>
        </div>
        <AdminTable columns={TX_COLS} data={RECENT_TRANSACTIONS} />
      </section>
    </div>
  );
}
