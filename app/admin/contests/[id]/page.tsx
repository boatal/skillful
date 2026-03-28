import { notFound } from "next/navigation";
import { AdminTable, Column } from "@/components/admin/admin-table";
import { ContestStatusControl } from "@/components/admin/contest-status-control";
import { StatusPill } from "@/components/ui/status-pill";
import { Avatar } from "@/components/ui/avatar";
import { ContestStatus, EntryStatus } from "@/types/enums";
import { formatCurrency, formatDateTime, formatGap } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedEntry {
  id: string;
  rank: number | null;
  user: { displayName: string; handle: string; avatarInitials: string; avatarColor: string };
  predictionCents: number;
  accuracyGapCents: number | null;
  payoutAmountCents: number | null;
  status: EntryStatus;
}

interface SeedContestDetail {
  id: string;
  title: string;
  market: string;
  status: ContestStatus;
  entryFeeCents: number;
  prizePoolCents: number;
  capacity: number;
  entries: number;
  locksAt: Date;
  resolvesAt: Date;
  officialDataSource: string;
  scoringFormulaVersion: string;
  officialValueCents: number | null;
  resolvedAt: Date | null;
  scoringRunVersion: string | null;
  payoutRunVersion: string | null;
  entryList: SeedEntry[];
}

const CONTEST_MAP: Record<string, SeedContestDetail> = {
  c1: {
    id: "c1",
    title: "BTC Friday Close",
    market: "BTC_USD",
    status: ContestStatus.OPEN,
    entryFeeCents: 500,
    prizePoolCents: 19000,
    capacity: 100,
    entries: 38,
    locksAt: new Date("2026-03-28T16:00:00Z"),
    resolvesAt: new Date("2026-03-28T21:00:00Z"),
    officialDataSource: "coinbase_close",
    scoringFormulaVersion: "v1_absolute_diff",
    officialValueCents: null,
    resolvedAt: null,
    scoringRunVersion: null,
    payoutRunVersion: null,
    entryList: [
      { id: "e1", rank: null, user: { displayName: "Jordan M.", handle: "jordanm", avatarInitials: "JM", avatarColor: "#5A67E8" }, predictionCents: 8550000, accuracyGapCents: null, payoutAmountCents: null, status: EntryStatus.CONFIRMED },
      { id: "e2", rank: null, user: { displayName: "Riley K.", handle: "rileyk", avatarInitials: "RK", avatarColor: "#0A8A5C" }, predictionCents: 8620000, accuracyGapCents: null, payoutAmountCents: null, status: EntryStatus.CONFIRMED },
      { id: "e3", rank: null, user: { displayName: "Alex B.", handle: "alexb", avatarInitials: "AB", avatarColor: "#1847F5" }, predictionCents: 8490000, accuracyGapCents: null, payoutAmountCents: null, status: EntryStatus.CONFIRMED },
    ],
  },
  c4: {
    id: "c4",
    title: "SOL Weekend Sprint",
    market: "SOL_USD",
    status: ContestStatus.RESOLVED,
    entryFeeCents: 200,
    prizePoolCents: 9400,
    capacity: 100,
    entries: 47,
    locksAt: new Date("2026-03-22T20:00:00Z"),
    resolvesAt: new Date("2026-03-23T20:00:00Z"),
    officialDataSource: "coinbase_close",
    scoringFormulaVersion: "v1_absolute_diff",
    officialValueCents: 19850,
    resolvedAt: new Date("2026-03-23T20:04:11Z"),
    scoringRunVersion: "scoring_v1.2.0",
    payoutRunVersion: "payout_v1.1.0",
    entryList: [
      { id: "e10", rank: 1, user: { displayName: "Riley K.", handle: "rileyk", avatarInitials: "RK", avatarColor: "#0A8A5C" }, predictionCents: 19900, accuracyGapCents: 50, payoutAmountCents: 5076, status: EntryStatus.PAID },
      { id: "e11", rank: 2, user: { displayName: "Morgan H.", handle: "morganh", avatarInitials: "MH", avatarColor: "#C43F3F" }, predictionCents: 19720, accuracyGapCents: 130, payoutAmountCents: 2538, status: EntryStatus.PAID },
      { id: "e12", rank: 3, user: { displayName: "Jordan M.", handle: "jordanm", avatarInitials: "JM", avatarColor: "#5A67E8" }, predictionCents: 20200, accuracyGapCents: 350, payoutAmountCents: 846, status: EntryStatus.PAID },
      { id: "e13", rank: 4, user: { displayName: "Alex B.", handle: "alexb", avatarInitials: "AB", avatarColor: "#1847F5" }, predictionCents: 19200, accuracyGapCents: 650, payoutAmountCents: null, status: EntryStatus.SCORED },
    ],
  },
};

// ── Entry table columns ────────────────────────────────────────

const ENTRY_COLS: Column<SeedEntry>[] = [
  {
    key: "rank",
    label: "Rank",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">
        {row.rank !== null ? `#${row.rank}` : "—"}
      </span>
    ),
  },
  {
    key: "user",
    label: "User",
    render: (row) => (
      <div className="flex items-center gap-2">
        <Avatar initials={row.user.avatarInitials} color={row.user.avatarColor} size="sm" />
        <div>
          <p className="text-sm font-medium text-ink">{row.user.displayName}</p>
          <p className="text-[11px] text-ink3">@{row.user.handle}</p>
        </div>
      </div>
    ),
  },
  {
    key: "predictionCents",
    label: "Prediction",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">
        {formatCurrency(row.predictionCents)}
      </span>
    ),
  },
  {
    key: "accuracyGapCents",
    label: "Gap",
    render: (row) => (
      <span className="font-mono text-sm text-ink2">
        {row.accuracyGapCents !== null ? formatGap(row.accuracyGapCents) : "—"}
      </span>
    ),
  },
  {
    key: "payoutAmountCents",
    label: "Payout",
    render: (row) => (
      <span className={cn("font-mono text-sm font-semibold", row.payoutAmountCents ? "text-up" : "text-ink3")}>
        {row.payoutAmountCents !== null ? formatCurrency(row.payoutAmountCents) : "—"}
      </span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => {
      const styleMap: Record<EntryStatus, string> = {
        [EntryStatus.PENDING]: "bg-surface text-ink3 border border-border",
        [EntryStatus.CONFIRMED]: "bg-accent2 text-accent border border-accent/20",
        [EntryStatus.LOCKED]: "bg-warn2 text-warn border border-warn/20",
        [EntryStatus.SCORED]: "bg-up2 text-up border border-up/20",
        [EntryStatus.PAID]: "bg-up2 text-up border border-up/20",
        [EntryStatus.REFUNDED]: "bg-surface text-ink3 border border-border",
        [EntryStatus.VOIDED]: "bg-danger2 text-danger border border-danger/20",
      };
      return (
        <span
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
            styleMap[row.status]
          )}
        >
          {row.status}
        </span>
      );
    },
  },
];

// ── Page ───────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminContestDetailPage({ params }: PageProps) {
  const { id } = await params;
  const contest = CONTEST_MAP[id];

  if (!contest) notFound();

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl font-semibold text-ink">
              {contest.title}
            </h1>
            <span className="text-[10px] font-mono bg-surface border border-border text-ink3 px-1.5 py-0.5 rounded-r4">
              {contest.market}
            </span>
          </div>
          <p className="text-xs text-ink3 font-mono">ID: {contest.id}</p>
        </div>
        <StatusPill status={contest.status} />
      </div>

      {/* Key details grid */}
      <section>
        <h2 className="text-[11px] text-ink3 uppercase tracking-wide font-semibold mb-3">
          Contest Details
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { label: "Entry Fee", value: formatCurrency(contest.entryFeeCents), mono: true },
            { label: "Prize Pool", value: formatCurrency(contest.prizePoolCents), mono: true, green: true },
            { label: "Capacity", value: String(contest.capacity), mono: true },
            { label: "Entries", value: `${contest.entries} / ${contest.capacity}`, mono: true },
            { label: "Data Source", value: contest.officialDataSource, mono: false },
            { label: "Scoring Formula", value: contest.scoringFormulaVersion, mono: true },
            { label: "Locks At", value: formatDateTime(contest.locksAt), mono: true },
            { label: "Resolves At", value: formatDateTime(contest.resolvesAt), mono: true },
          ].map((item) => (
            <div key={item.label} className="bg-card border border-border rounded-r8 px-3 py-2.5">
              <p className="text-[10px] text-ink3 uppercase tracking-wide font-semibold mb-0.5">
                {item.label}
              </p>
              <p className={cn("text-sm", item.mono ? "font-mono" : "", item.green ? "text-up font-semibold" : "text-ink2")}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Status control */}
      <section className="bg-card border border-border rounded-r12 p-4">
        <h2 className="text-[11px] text-ink3 uppercase tracking-wide font-semibold mb-3">
          Status Management
        </h2>
        <ContestStatusControl
          contestId={contest.id}
          currentStatus={contest.status}
        />
      </section>

      {/* Resolution info (if resolved) */}
      {contest.status === ContestStatus.RESOLVED && contest.officialValueCents !== null && (
        <section className="bg-card border border-border rounded-r12 p-4">
          <h2 className="text-[11px] text-ink3 uppercase tracking-wide font-semibold mb-3">
            Resolution
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <p className="text-[10px] text-ink3 uppercase tracking-wide font-semibold mb-0.5">Official Value</p>
              <p className="font-mono text-lg font-semibold text-ink">
                {formatCurrency(contest.officialValueCents)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-ink3 uppercase tracking-wide font-semibold mb-0.5">Resolved At</p>
              <p className="text-sm font-mono text-ink2">
                {contest.resolvedAt ? formatDateTime(contest.resolvedAt) : "—"}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-ink3 uppercase tracking-wide font-semibold mb-0.5">Scoring Run</p>
              <p className="text-xs font-mono text-ink3">{contest.scoringRunVersion ?? "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink3 uppercase tracking-wide font-semibold mb-0.5">Payout Run</p>
              <p className="text-xs font-mono text-ink3">{contest.payoutRunVersion ?? "—"}</p>
            </div>
          </div>
        </section>
      )}

      {/* Manual override placeholder */}
      <section className="bg-surface border border-border rounded-r12 p-4">
        <h2 className="text-[11px] text-ink3 uppercase tracking-wide font-semibold mb-2">
          Manual Override
        </h2>
        <p className="text-sm text-ink3 italic">
          Manual resolution override — coming soon. All overrides will be recorded in the audit log with operator attribution.
        </p>
      </section>

      {/* Entries table */}
      <section>
        <h2 className="text-sm font-semibold text-ink uppercase tracking-wide mb-3">
          Entries ({contest.entries})
        </h2>
        <AdminTable
          columns={ENTRY_COLS}
          data={contest.entryList}
          emptyMessage="No entries yet."
        />
      </section>
    </div>
  );
}
