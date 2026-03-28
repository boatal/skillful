"use client";

import { useState } from "react";
import { AdminTable, Column } from "@/components/admin/admin-table";
import { Chip } from "@/components/ui/chip";
import { TransactionCategory, TransactionStatus } from "@/types/enums";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedTransaction {
  id: string;
  userId: string;
  user: string;
  category: TransactionCategory;
  amountCents: number;
  status: TransactionStatus;
  contest: string | null;
  createdAt: Date;
}

const TRANSACTIONS: SeedTransaction[] = [
  { id: "tx001", userId: "u1", user: "Jordan M.", category: TransactionCategory.PAYOUT_WIN, amountCents: 5040, status: TransactionStatus.COMPLETED, contest: "SPY Monthly Close", createdAt: new Date("2026-03-27T09:14:00Z") },
  { id: "tx002", userId: "u2", user: "Riley K.", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "BTC Friday Close", createdAt: new Date("2026-03-27T09:01:00Z") },
  { id: "tx003", userId: "u6", user: "Alex B.", category: TransactionCategory.DEPOSIT, amountCents: 5000, status: TransactionStatus.COMPLETED, contest: null, createdAt: new Date("2026-03-27T08:50:00Z") },
  { id: "tx004", userId: "u4", user: "Sam T.", category: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "ETH Weekly Prediction", createdAt: new Date("2026-03-27T08:44:00Z") },
  { id: "tx005", userId: "u7", user: "Chris L.", category: TransactionCategory.REFUND, amountCents: 500, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-27T08:30:00Z") },
  { id: "tx006", userId: "u8", user: "Dana P.", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "BTC Friday Close", createdAt: new Date("2026-03-27T08:15:00Z") },
  { id: "tx007", userId: "u3", user: "Morgan H.", category: TransactionCategory.PAYOUT_WIN, amountCents: 2520, status: TransactionStatus.COMPLETED, contest: "SPY Monthly Close", createdAt: new Date("2026-03-27T08:00:00Z") },
  { id: "tx008", userId: "u1", user: "Jordan M.", category: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "AAPL Earnings Day", createdAt: new Date("2026-03-26T22:00:00Z") },
  { id: "tx009", userId: "u5", user: "Taylor W.", category: TransactionCategory.WITHDRAWAL, amountCents: -10000, status: TransactionStatus.PENDING, contest: null, createdAt: new Date("2026-03-26T21:30:00Z") },
  { id: "tx010", userId: "u2", user: "Riley K.", category: TransactionCategory.PAYOUT_WIN, amountCents: 840, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-26T20:00:00Z") },
  { id: "tx011", userId: "u9", user: "Jamie R.", category: TransactionCategory.DEPOSIT, amountCents: 2000, status: TransactionStatus.COMPLETED, contest: null, createdAt: new Date("2026-03-26T18:00:00Z") },
  { id: "tx012", userId: "u11", user: "Quinn S.", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "ETH Weekly Prediction", createdAt: new Date("2026-03-26T17:30:00Z") },
  { id: "tx013", userId: "u6", user: "Alex B.", category: TransactionCategory.PAYOUT_WIN, amountCents: 8400, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-23T20:05:00Z") },
  { id: "tx014", userId: "u13", user: "Avery D.", category: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "SOL Weekend Sprint", createdAt: new Date("2026-03-22T19:00:00Z") },
  { id: "tx015", userId: "u3", user: "Morgan H.", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, contest: "BTC Friday Close", createdAt: new Date("2026-03-22T15:00:00Z") },
  { id: "tx016", userId: "u4", user: "Sam T.", category: TransactionCategory.VOID_RETURN, amountCents: 100, status: TransactionStatus.COMPLETED, contest: "SOL Volatility Watch", createdAt: new Date("2026-03-16T10:00:00Z") },
  { id: "tx017", userId: "u14", user: "Jordan C.", category: TransactionCategory.DEPOSIT, amountCents: 1000, status: TransactionStatus.COMPLETED, contest: null, createdAt: new Date("2026-03-15T12:00:00Z") },
  { id: "tx018", userId: "u5", user: "Taylor W.", category: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, contest: "AAPL Earnings Day", createdAt: new Date("2026-03-14T10:00:00Z") },
  { id: "tx019", userId: "u1", user: "Jordan M.", category: TransactionCategory.PLATFORM_FEE, amountCents: -50, status: TransactionStatus.COMPLETED, contest: "SPY Monthly Close", createdAt: new Date("2026-03-13T09:00:00Z") },
  { id: "tx020", userId: "u10", user: "Casey F.", category: TransactionCategory.ADJUSTMENT, amountCents: 0, status: TransactionStatus.REVERSED, contest: null, createdAt: new Date("2026-03-10T11:00:00Z") },
  { id: "tx021", userId: "u7", user: "Chris L.", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.FAILED, contest: "BTC Monday Open", createdAt: new Date("2026-03-09T08:00:00Z") },
  { id: "tx022", userId: "u12", user: "Blake N.", category: TransactionCategory.DEPOSIT, amountCents: 3000, status: TransactionStatus.PENDING, contest: null, createdAt: new Date("2026-03-08T14:00:00Z") },
];

// ── Style maps ─────────────────────────────────────────────────

const CATEGORY_STYLES: Record<TransactionCategory, string> = {
  [TransactionCategory.ENTRY_FEE]: "bg-accent2 text-accent border border-accent/20",
  [TransactionCategory.PAYOUT_WIN]: "bg-up2 text-up border border-up/20",
  [TransactionCategory.DEPOSIT]: "bg-up2 text-up border border-up/20",
  [TransactionCategory.WITHDRAWAL]: "bg-warn2 text-warn border border-warn/20",
  [TransactionCategory.REFUND]: "bg-surface text-ink3 border border-border",
  [TransactionCategory.VOID_RETURN]: "bg-surface text-ink3 border border-border",
  [TransactionCategory.PLATFORM_FEE]: "bg-danger2 text-danger border border-danger/20",
  [TransactionCategory.ADJUSTMENT]: "bg-surface text-ink3 border border-border",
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

const STATUS_STYLES: Record<TransactionStatus, string> = {
  [TransactionStatus.COMPLETED]: "bg-up2 text-up border border-up/20",
  [TransactionStatus.PENDING]: "bg-warn2 text-warn border border-warn/20",
  [TransactionStatus.FAILED]: "bg-danger2 text-danger border border-danger/20",
  [TransactionStatus.REVERSED]: "bg-surface text-ink3 border border-border",
};

// ── Filter ─────────────────────────────────────────────────────

type FilterType = "all" | TransactionCategory;

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Entry Fees", value: TransactionCategory.ENTRY_FEE },
  { label: "Payouts", value: TransactionCategory.PAYOUT_WIN },
  { label: "Deposits", value: TransactionCategory.DEPOSIT },
  { label: "Withdrawals", value: TransactionCategory.WITHDRAWAL },
  { label: "Refunds", value: TransactionCategory.REFUND },
];

// ── Columns ────────────────────────────────────────────────────

const COLUMNS: Column<SeedTransaction>[] = [
  {
    key: "id",
    label: "ID",
    render: (row) => (
      <span className="font-mono text-[11px] text-ink3">{row.id}</span>
    ),
  },
  {
    key: "user",
    label: "User",
    render: (row) => <span className="text-sm text-ink">{row.user}</span>,
  },
  {
    key: "category",
    label: "Category",
    render: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
          CATEGORY_STYLES[row.category]
        )}
      >
        {CATEGORY_LABELS[row.category]}
      </span>
    ),
  },
  {
    key: "amountCents",
    label: "Amount",
    render: (row) => (
      <span
        className={cn(
          "font-mono text-sm font-semibold",
          row.amountCents > 0 ? "text-up" : row.amountCents < 0 ? "text-danger" : "text-ink3"
        )}
      >
        {row.amountCents > 0 ? "+" : ""}{formatCurrency(row.amountCents)}
      </span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
          STATUS_STYLES[row.status]
        )}
      >
        {row.status}
      </span>
    ),
  },
  {
    key: "contest",
    label: "Contest",
    render: (row) => (
      <span className="text-xs text-ink3 max-w-[140px] truncate block">
        {row.contest ?? "—"}
      </span>
    ),
  },
  {
    key: "createdAt",
    label: "Date / Time",
    render: (row) => (
      <span className="text-xs font-mono text-ink3">{formatDateTime(row.createdAt)}</span>
    ),
  },
];

// ── Component ──────────────────────────────────────────────────

export default function AdminTransactionsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filtered = TRANSACTIONS.filter(
    (t) => activeFilter === "all" || t.category === activeFilter
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="font-serif text-2xl font-semibold text-ink">Transactions</h1>
        <span className="inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-semibold bg-surface border border-border text-ink3">
          {TRANSACTIONS.length}
        </span>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Chip
              key={f.value}
              label={f.label}
              active={activeFilter === f.value}
              onClick={() => setActiveFilter(f.value)}
            />
          ))}
        </div>
        {/* Date range placeholder */}
        <div className="flex items-center gap-2 ml-auto">
          <input
            type="date"
            readOnly
            className="bg-card border border-border rounded-r8 px-2 py-1.5 text-xs text-ink3 focus:outline-none cursor-default"
            placeholder="From"
          />
          <span className="text-ink3 text-xs">—</span>
          <input
            type="date"
            readOnly
            className="bg-card border border-border rounded-r8 px-2 py-1.5 text-xs text-ink3 focus:outline-none cursor-default"
            placeholder="To"
          />
        </div>
      </div>

      {/* Table */}
      <AdminTable
        columns={COLUMNS}
        data={filtered}
        emptyMessage="No transactions match your filters."
      />
    </div>
  );
}
