"use client";

import { useState } from "react";
import { AdminTable, Column } from "@/components/admin/admin-table";
import { Avatar } from "@/components/ui/avatar";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import {
  AccountStatus,
  VerificationStatus,
  RiskStatus,
  UserRole,
} from "@/types/enums";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedUser {
  id: string;
  displayName: string;
  email: string;
  handle: string;
  avatarInitials: string;
  avatarColor: string;
  role: UserRole;
  accountStatus: AccountStatus;
  verificationStatus: VerificationStatus;
  riskStatus: RiskStatus;
  netPnlCents: number;
  createdAt: Date;
}

const USERS: SeedUser[] = [
  { id: "u1", displayName: "Jordan M.", email: "jordan@example.com", handle: "jordanm", avatarInitials: "JM", avatarColor: "#5A67E8", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 12400, createdAt: new Date("2025-11-01") },
  { id: "u2", displayName: "Riley K.", email: "riley@example.com", handle: "rileyk", avatarInitials: "RK", avatarColor: "#0A8A5C", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 8200, createdAt: new Date("2025-11-15") },
  { id: "u3", displayName: "Morgan H.", email: "morgan@example.com", handle: "morganh", avatarInitials: "MH", avatarColor: "#C43F3F", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.MEDIUM, netPnlCents: -1800, createdAt: new Date("2025-12-01") },
  { id: "u4", displayName: "Sam T.", email: "sam@example.com", handle: "samt", avatarInitials: "ST", avatarColor: "#8B5CF6", role: UserRole.USER, accountStatus: AccountStatus.SUSPENDED, verificationStatus: VerificationStatus.PENDING, riskStatus: RiskStatus.HIGH, netPnlCents: -500, createdAt: new Date("2025-12-20") },
  { id: "u5", displayName: "Taylor W.", email: "taylor@example.com", handle: "taylorw", avatarInitials: "TW", avatarColor: "#E57C13", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.UNVERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 3300, createdAt: new Date("2026-01-05") },
  { id: "u6", displayName: "Alex B.", email: "alexb@example.com", handle: "alexb", avatarInitials: "AB", avatarColor: "#1847F5", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 22100, createdAt: new Date("2026-01-10") },
  { id: "u7", displayName: "Chris L.", email: "chrisl@example.com", handle: "chrisl", avatarInitials: "CL", avatarColor: "#2D8B6E", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 5600, createdAt: new Date("2026-01-18") },
  { id: "u8", displayName: "Dana P.", email: "danap@example.com", handle: "danap", avatarInitials: "DP", avatarColor: "#C9931A", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.PENDING, riskStatus: RiskStatus.MEDIUM, netPnlCents: -2200, createdAt: new Date("2026-01-25") },
  { id: "u9", displayName: "Jamie R.", email: "jamie@example.com", handle: "jamier", avatarInitials: "JR", avatarColor: "#5A67E8", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 9800, createdAt: new Date("2026-02-01") },
  { id: "u10", displayName: "Casey F.", email: "casey@example.com", handle: "caseyf", avatarInitials: "CF", avatarColor: "#0A8A5C", role: UserRole.USER, accountStatus: AccountStatus.BANNED, verificationStatus: VerificationStatus.REJECTED, riskStatus: RiskStatus.BLOCKED, netPnlCents: 0, createdAt: new Date("2026-02-05") },
  { id: "u11", displayName: "Quinn S.", email: "quinn@example.com", handle: "quinns", avatarInitials: "QS", avatarColor: "#8B5CF6", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 14500, createdAt: new Date("2026-02-10") },
  { id: "u12", displayName: "Blake N.", email: "blake@example.com", handle: "blaken", avatarInitials: "BN", avatarColor: "#E57C13", role: UserRole.USER, accountStatus: AccountStatus.PENDING_VERIFICATION, verificationStatus: VerificationStatus.PENDING, riskStatus: RiskStatus.MEDIUM, netPnlCents: 0, createdAt: new Date("2026-02-20") },
  { id: "u13", displayName: "Avery D.", email: "avery@example.com", handle: "averyd", avatarInitials: "AD", avatarColor: "#C43F3F", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 6700, createdAt: new Date("2026-03-01") },
  { id: "u14", displayName: "Jordan C.", email: "jordanc@example.com", handle: "jordanc", avatarInitials: "JC", avatarColor: "#1847F5", role: UserRole.USER, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.UNVERIFIED, riskStatus: RiskStatus.MEDIUM, netPnlCents: -400, createdAt: new Date("2026-03-10") },
  { id: "u15", displayName: "Skylar V.", email: "skylar@example.com", handle: "skylarv", avatarInitials: "SV", avatarColor: "#2D8B6E", role: UserRole.ADMIN, accountStatus: AccountStatus.ACTIVE, verificationStatus: VerificationStatus.VERIFIED, riskStatus: RiskStatus.LOW, netPnlCents: 0, createdAt: new Date("2025-10-01") },
];

// ── Status styles ──────────────────────────────────────────────

const ACCOUNT_STATUS_STYLES: Record<AccountStatus, string> = {
  [AccountStatus.ACTIVE]: "bg-up2 text-up border border-up/20",
  [AccountStatus.SUSPENDED]: "bg-warn2 text-warn border border-warn/20",
  [AccountStatus.BANNED]: "bg-danger2 text-danger border border-danger/20",
  [AccountStatus.PENDING_VERIFICATION]: "bg-accent2 text-accent border border-accent/20",
};

const VERIFICATION_STATUS_STYLES: Record<VerificationStatus, string> = {
  [VerificationStatus.VERIFIED]: "bg-up2 text-up border border-up/20",
  [VerificationStatus.PENDING]: "bg-warn2 text-warn border border-warn/20",
  [VerificationStatus.UNVERIFIED]: "bg-surface text-ink3 border border-border",
  [VerificationStatus.REJECTED]: "bg-danger2 text-danger border border-danger/20",
};

const RISK_STATUS_STYLES: Record<RiskStatus, string> = {
  [RiskStatus.LOW]: "bg-up2 text-up border border-up/20",
  [RiskStatus.MEDIUM]: "bg-warn2 text-warn border border-warn/20",
  [RiskStatus.HIGH]: "bg-danger2 text-danger border border-danger/20",
  [RiskStatus.BLOCKED]: "bg-danger2 text-danger border border-danger/20",
};

// ── Filter options ─────────────────────────────────────────────

type FilterType = "all" | AccountStatus;

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: AccountStatus.ACTIVE },
  { label: "Suspended", value: AccountStatus.SUSPENDED },
  { label: "Banned", value: AccountStatus.BANNED },
  { label: "Pending Verification", value: AccountStatus.PENDING_VERIFICATION },
];

// ── Columns ────────────────────────────────────────────────────

const COLUMNS: Column<SeedUser>[] = [
  {
    key: "displayName",
    label: "User",
    render: (row) => (
      <div className="flex items-center gap-2.5">
        <Avatar initials={row.avatarInitials} color={row.avatarColor} size="sm" />
        <div>
          <p className="text-sm font-medium text-ink">{row.displayName}</p>
          <p className="text-[11px] text-ink3">@{row.handle}</p>
        </div>
      </div>
    ),
  },
  {
    key: "email",
    label: "Email",
    render: (row) => <span className="text-xs text-ink2">{row.email}</span>,
  },
  {
    key: "accountStatus",
    label: "Account",
    render: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
          ACCOUNT_STATUS_STYLES[row.accountStatus]
        )}
      >
        {row.accountStatus.replace("_", " ")}
      </span>
    ),
  },
  {
    key: "verificationStatus",
    label: "Verification",
    render: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
          VERIFICATION_STATUS_STYLES[row.verificationStatus]
        )}
      >
        {row.verificationStatus}
      </span>
    ),
  },
  {
    key: "riskStatus",
    label: "Risk",
    render: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-r4 text-[10px] font-semibold",
          RISK_STATUS_STYLES[row.riskStatus]
        )}
      >
        {row.riskStatus}
      </span>
    ),
  },
  {
    key: "netPnlCents",
    label: "Net P&L",
    render: (row) => (
      <span
        className={cn(
          "font-mono text-sm font-semibold",
          row.netPnlCents > 0 ? "text-up" : row.netPnlCents < 0 ? "text-danger" : "text-ink3"
        )}
      >
        {row.netPnlCents >= 0 ? "+" : ""}{formatCurrency(row.netPnlCents)}
      </span>
    ),
  },
  {
    key: "createdAt",
    label: "Joined",
    render: (row) => (
      <span className="text-xs font-mono text-ink3">{formatDateTime(row.createdAt)}</span>
    ),
  },
  {
    key: "id",
    label: "Actions",
    render: (row) => (
      <div className="flex items-center gap-2">
        <button className="text-xs text-accent hover:underline font-medium">View</button>
        {row.accountStatus === AccountStatus.ACTIVE && (
          <button className="text-xs text-warn hover:underline font-medium">Suspend</button>
        )}
      </div>
    ),
  },
];

// ── Component ──────────────────────────────────────────────────

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filtered = USERS.filter((u) => {
    const matchesFilter =
      activeFilter === "all" || u.accountStatus === activeFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      u.displayName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.handle.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="font-serif text-2xl font-semibold text-ink">Users</h1>
        <span className="inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-semibold bg-surface border border-border text-ink3">
          {USERS.length}
        </span>
      </div>

      {/* Search */}
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, or handle…"
          className="w-full max-w-sm bg-card border border-border rounded-r8 px-3 py-2 text-sm text-ink placeholder:text-ink3 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
        />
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
        emptyMessage="No users match your filters."
      />
    </div>
  );
}
