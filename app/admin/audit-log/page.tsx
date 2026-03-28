"use client";

import { useState } from "react";
import { AuditAction, AuditEntityType, UserRole } from "@/types/enums";
import { Chip } from "@/components/ui/chip";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedAuditLog {
  id: string;
  createdAt: Date;
  actorName: string;
  actorRole: UserRole;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  details: Record<string, unknown>;
  expanded?: boolean;
}

const AUDIT_LOGS: SeedAuditLog[] = [
  {
    id: "al015",
    createdAt: new Date("2026-03-27T09:14:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.PAYOUT_APPROVED,
    entityType: AuditEntityType.PAYOUT,
    entityId: "pay-031",
    details: { userId: "u1", contestId: "c5", amountCents: 5040, rank: 1 },
  },
  {
    id: "al014",
    createdAt: new Date("2026-03-27T08:52:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.PAYOUT_APPROVED,
    entityType: AuditEntityType.PAYOUT,
    entityId: "pay-030",
    details: { userId: "u3", contestId: "c5", amountCents: 2520, rank: 2 },
  },
  {
    id: "al013",
    createdAt: new Date("2026-03-27T08:30:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.REFUND_ISSUED,
    entityType: AuditEntityType.TRANSACTION,
    entityId: "tx005",
    details: { userId: "u7", contestId: "c4", amountCents: 500, reason: "Duplicate entry" },
  },
  {
    id: "al012",
    createdAt: new Date("2026-03-26T22:05:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.USER_SUSPENDED,
    entityType: AuditEntityType.USER,
    entityId: "u4",
    details: { previousStatus: "ACTIVE", reason: "Suspicious activity flagged by risk engine", riskScore: 87 },
  },
  {
    id: "al011",
    createdAt: new Date("2026-03-23T20:10:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_RESOLVED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c4",
    details: { officialValueCents: 19850, source: "coinbase_close", scoringRun: "scoring_v1.2.0", payoutRun: "payout_v1.1.0", entryCount: 47 },
  },
  {
    id: "al010",
    createdAt: new Date("2026-03-23T20:00:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_LOCKED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c4",
    details: { lockedEntryCount: 47, prizePoolCents: 9400 },
  },
  {
    id: "al009",
    createdAt: new Date("2026-03-21T20:05:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_RESOLVED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c5",
    details: { officialValueCents: 549200, source: "alpaca_close", scoringRun: "scoring_v1.2.0", payoutRun: "payout_v1.1.0", entryCount: 83 },
  },
  {
    id: "al008",
    createdAt: new Date("2026-03-21T15:00:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_LOCKED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c5",
    details: { lockedEntryCount: 83, prizePoolCents: 16600 },
  },
  {
    id: "al007",
    createdAt: new Date("2026-03-16T10:05:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.CONTEST_VOIDED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c7",
    details: { reason: "Data feed unavailable at resolution time", affectedEntries: 12, refundAmount: 1200 },
  },
  {
    id: "al006",
    createdAt: new Date("2026-03-15T11:30:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.PAYOUT_HELD,
    entityType: AuditEntityType.PAYOUT,
    entityId: "pay-029",
    details: { userId: "u10", reason: "Account under review — risk flag", amountCents: 2400 },
  },
  {
    id: "al005",
    createdAt: new Date("2026-03-10T11:05:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.USER_BANNED,
    entityType: AuditEntityType.USER,
    entityId: "u10",
    details: { previousStatus: "SUSPENDED", reason: "Confirmed collusion pattern detected", riskStatus: "BLOCKED" },
  },
  {
    id: "al004",
    createdAt: new Date("2026-03-08T09:00:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_OPENED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c3",
    details: { title: "AAPL Earnings Day", market: "AAPL", entryFeeCents: 200, capacity: 100 },
  },
  {
    id: "al003",
    createdAt: new Date("2026-03-05T14:00:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.USER_VERIFIED,
    entityType: AuditEntityType.USER,
    entityId: "u9",
    details: { displayName: "Jamie R.", previousVerification: "PENDING", documents: ["id_front", "id_back"] },
  },
  {
    id: "al002",
    createdAt: new Date("2026-03-01T10:00:00Z"),
    actorName: "system",
    actorRole: UserRole.OPERATOR,
    action: AuditAction.CONTEST_CREATED,
    entityType: AuditEntityType.CONTEST,
    entityId: "c2",
    details: { title: "ETH Weekly Prediction", market: "ETH_USD", entryFeeCents: 500, capacity: 50 },
  },
  {
    id: "al001",
    createdAt: new Date("2026-02-28T09:00:00Z"),
    actorName: "Skylar V.",
    actorRole: UserRole.ADMIN,
    action: AuditAction.MANUAL_ADJUSTMENT,
    entityType: AuditEntityType.LEDGER_ENTRY,
    entityId: "le-009",
    details: { userId: "u3", amountCents: -500, reason: "Correction for double-credited entry fee", authorizedBy: "Skylar V." },
  },
];

// ── Filter types ───────────────────────────────────────────────

type EntityFilter = "all" | AuditEntityType;

const ENTITY_FILTERS: { label: string; value: EntityFilter }[] = [
  { label: "All", value: "all" },
  { label: "Users", value: AuditEntityType.USER },
  { label: "Contests", value: AuditEntityType.CONTEST },
  { label: "Payouts", value: AuditEntityType.PAYOUT },
  { label: "Transactions", value: AuditEntityType.TRANSACTION },
];

const ROLE_STYLES: Record<UserRole, string> = {
  [UserRole.ADMIN]: "bg-accent2 text-accent border border-accent/20",
  [UserRole.OPERATOR]: "bg-surface text-ink3 border border-border",
  [UserRole.USER]: "bg-up2 text-up border border-up/20",
};

const ACTION_STYLES: Partial<Record<AuditAction, string>> = {
  [AuditAction.USER_BANNED]: "text-danger",
  [AuditAction.USER_SUSPENDED]: "text-warn",
  [AuditAction.CONTEST_VOIDED]: "text-danger",
  [AuditAction.CONTEST_CANCELED]: "text-danger",
  [AuditAction.PAYOUT_HELD]: "text-warn",
  [AuditAction.PAYOUT_APPROVED]: "text-up",
  [AuditAction.CONTEST_RESOLVED]: "text-up",
};

// ── Row component ──────────────────────────────────────────────

function AuditLogRow({ log }: { log: SeedAuditLog }) {
  const [expanded, setExpanded] = useState(false);
  const actionColor = ACTION_STYLES[log.action] ?? "text-ink2";

  return (
    <>
      <tr className="hover:bg-surface/50 transition-colors duration-100">
        <td className="px-4 py-3 border-t border-border whitespace-nowrap">
          <span className="font-mono text-[11px] text-ink3">
            {formatDateTime(log.createdAt)}
          </span>
        </td>
        <td className="px-4 py-3 border-t border-border whitespace-nowrap">
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-ink2">{log.actorName}</span>
            <span
              className={cn(
                "inline-flex items-center px-1.5 py-0.5 rounded-r4 text-[9px] font-semibold uppercase tracking-wide",
                ROLE_STYLES[log.actorRole]
              )}
            >
              {log.actorRole}
            </span>
          </div>
        </td>
        <td className="px-4 py-3 border-t border-border whitespace-nowrap">
          <span className={cn("font-mono text-xs font-semibold", actionColor)}>
            {log.action}
          </span>
        </td>
        <td className="px-4 py-3 border-t border-border whitespace-nowrap">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wide text-ink3 font-semibold">
              {log.entityType}
            </span>
            <span className="font-mono text-[10px] text-ink3 bg-surface border border-border px-1.5 py-0.5 rounded-r4">
              {log.entityId}
            </span>
          </div>
        </td>
        <td className="px-4 py-3 border-t border-border">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-xs text-accent hover:underline font-mono"
          >
            {expanded ? "Hide ▲" : "Details ▼"}
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-surface/30">
          <td colSpan={5} className="px-4 py-3 border-t border-border">
            <pre className="text-[11px] font-mono text-ink3 whitespace-pre-wrap break-all">
              {JSON.stringify(log.details, null, 2)}
            </pre>
          </td>
        </tr>
      )}
    </>
  );
}

// ── Page ───────────────────────────────────────────────────────

export default function AdminAuditLogPage() {
  const [entityFilter, setEntityFilter] = useState<EntityFilter>("all");

  const filtered = AUDIT_LOGS.filter(
    (l) => entityFilter === "all" || l.entityType === entityFilter
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="font-serif text-2xl font-semibold text-ink">Audit Log</h1>
        <span className="inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-semibold bg-surface border border-border text-ink3">
          read-only
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {ENTITY_FILTERS.map((f) => (
            <Chip
              key={f.value}
              label={f.label}
              active={entityFilter === f.value}
              onClick={() => setEntityFilter(f.value)}
            />
          ))}
        </div>
        {/* Date range placeholder */}
        <div className="flex items-center gap-2 ml-auto">
          <input
            type="date"
            readOnly
            className="bg-card border border-border rounded-r8 px-2 py-1.5 text-xs text-ink3 focus:outline-none cursor-default"
          />
          <span className="text-ink3 text-xs">—</span>
          <input
            type="date"
            readOnly
            className="bg-card border border-border rounded-r8 px-2 py-1.5 text-xs text-ink3 focus:outline-none cursor-default"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-r12 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max border-collapse">
            <thead>
              <tr className="bg-surface">
                {["Time", "Actor", "Action", "Entity", "Details"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] uppercase tracking-wider text-ink3 font-semibold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-ink3">
                    No audit events match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((log) => <AuditLogRow key={log.id} log={log} />)
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
