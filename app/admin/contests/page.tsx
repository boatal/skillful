"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminTable, Column } from "@/components/admin/admin-table";
import { StatusPill } from "@/components/ui/status-pill";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { ContestStatus } from "@/types/enums";
import { formatCurrency, formatDateTime } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedContest {
  id: string;
  title: string;
  market: string;
  status: ContestStatus;
  entryFeeCents: number;
  prizePoolCents: number;
  entries: number;
  capacity: number | null;
  locksAt: Date;
  resolvesAt: Date;
}

const CONTESTS: SeedContest[] = [
  {
    id: "c1",
    title: "BTC Friday Close",
    market: "BTC_USD",
    status: ContestStatus.OPEN,
    entryFeeCents: 500,
    prizePoolCents: 19000,
    entries: 38,
    capacity: 100,
    locksAt: new Date("2026-03-28T16:00:00Z"),
    resolvesAt: new Date("2026-03-28T21:00:00Z"),
  },
  {
    id: "c2",
    title: "ETH Weekly Prediction",
    market: "ETH_USD",
    status: ContestStatus.OPEN,
    entryFeeCents: 500,
    prizePoolCents: 11000,
    entries: 22,
    capacity: 50,
    locksAt: new Date("2026-03-29T16:00:00Z"),
    resolvesAt: new Date("2026-03-29T21:00:00Z"),
  },
  {
    id: "c3",
    title: "AAPL Earnings Day",
    market: "AAPL",
    status: ContestStatus.OPEN,
    entryFeeCents: 200,
    prizePoolCents: 12200,
    entries: 61,
    capacity: 100,
    locksAt: new Date("2026-03-31T14:30:00Z"),
    resolvesAt: new Date("2026-03-31T20:00:00Z"),
  },
  {
    id: "c4",
    title: "SOL Weekend Sprint",
    market: "SOL_USD",
    status: ContestStatus.RESOLVED,
    entryFeeCents: 200,
    prizePoolCents: 9400,
    entries: 47,
    capacity: 100,
    locksAt: new Date("2026-03-22T20:00:00Z"),
    resolvesAt: new Date("2026-03-23T20:00:00Z"),
  },
  {
    id: "c5",
    title: "SPY Monthly Close",
    market: "SPY",
    status: ContestStatus.RESOLVED,
    entryFeeCents: 200,
    prizePoolCents: 16600,
    entries: 83,
    capacity: 100,
    locksAt: new Date("2026-03-21T15:00:00Z"),
    resolvesAt: new Date("2026-03-21T20:00:00Z"),
  },
  {
    id: "c6",
    title: "BTC Monday Open",
    market: "BTC_USD",
    status: ContestStatus.SCHEDULED,
    entryFeeCents: 500,
    prizePoolCents: 0,
    entries: 0,
    capacity: 100,
    locksAt: new Date("2026-03-30T14:00:00Z"),
    resolvesAt: new Date("2026-03-30T20:00:00Z"),
  },
  {
    id: "c7",
    title: "SOL Volatility Watch",
    market: "SOL_USD",
    status: ContestStatus.VOIDED,
    entryFeeCents: 100,
    prizePoolCents: 0,
    entries: 12,
    capacity: 50,
    locksAt: new Date("2026-03-15T12:00:00Z"),
    resolvesAt: new Date("2026-03-15T18:00:00Z"),
  },
];

// ── Filter ─────────────────────────────────────────────────────

type FilterType = "all" | ContestStatus;

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Open", value: ContestStatus.OPEN },
  { label: "Locked", value: ContestStatus.LOCKED },
  { label: "Resolved", value: ContestStatus.RESOLVED },
  { label: "Voided", value: ContestStatus.VOIDED },
  { label: "Scheduled", value: ContestStatus.SCHEDULED },
];

// ── Columns ────────────────────────────────────────────────────

const COLUMNS: Column<SeedContest>[] = [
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
    key: "entryFeeCents",
    label: "Entry Fee",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">{formatCurrency(row.entryFeeCents)}</span>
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
    key: "entries",
    label: "Entries",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">
        {row.entries}
        {row.capacity !== null ? `/${row.capacity}` : ""}
      </span>
    ),
  },
  {
    key: "locksAt",
    label: "Locks At",
    render: (row) => (
      <span className="text-xs font-mono text-ink3">{formatDateTime(row.locksAt)}</span>
    ),
  },
  {
    key: "resolvesAt",
    label: "Resolves At",
    render: (row) => (
      <span className="text-xs font-mono text-ink3">{formatDateTime(row.resolvesAt)}</span>
    ),
  },
  {
    key: "id",
    label: "Actions",
    render: (row) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/contests/${row.id}`}
          className="text-xs text-accent hover:underline font-medium"
        >
          View
        </Link>
        {row.status === ContestStatus.OPEN && (
          <button className="text-xs text-warn hover:underline font-medium">Lock</button>
        )}
        {(row.status === ContestStatus.OPEN || row.status === ContestStatus.LOCKED) && (
          <button className="text-xs text-danger hover:underline font-medium">Void</button>
        )}
      </div>
    ),
  },
];

// ── Component ──────────────────────────────────────────────────

export default function AdminContestsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filtered = CONTESTS.filter(
    (c) => activeFilter === "all" || c.status === activeFilter
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-ink">Contests</h1>
        <Button variant="outline" size="sm">
          + Create Contest
        </Button>
      </div>

      {/* Filter chips */}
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

      {/* Table */}
      <AdminTable
        columns={COLUMNS}
        data={filtered}
        emptyMessage="No contests match your filters."
      />
    </div>
  );
}
