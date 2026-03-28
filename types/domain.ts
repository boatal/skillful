// ============================================================
// DOMAIN TYPES — source of truth for all cross-domain entities
// All services and UI must import from here, not redefine.
// Amounts are in CENTS (integer) unless suffixed with _display
// ============================================================

import {
  ContestStatus,
  ContestType,
  MarketSymbol,
  EntryStatus,
  UserRole,
  AccountStatus,
  VerificationStatus,
  RiskStatus,
  TransactionCategory,
  TransactionStatus,
  PayoutStatus,
  TierLevel,
  AuditAction,
  AuditEntityType,
} from "./enums";

// ── User ──────────────────────────────────────────────────────

export interface User {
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
  jurisdiction: string | null; // ISO 3166-1 alpha-2
  createdAt: Date;
  updatedAt: Date;
}

// ── Wallet ────────────────────────────────────────────────────

export interface WalletSummary {
  userId: string;
  availableBalanceCents: number;
  pendingBalanceCents: number;
  totalWonCents: number;
  totalEnteredCents: number;
  netPnlCents: number;
}

// ── Contest / Challenge ───────────────────────────────────────

export interface Contest {
  id: string;
  title: string;
  marketSymbol: MarketSymbol;
  contestType: ContestType;
  entryFeeCents: number;
  prizePoolCents: number;
  platformFeePct: number;        // e.g. 0.10 = 10%
  status: ContestStatus;
  capacity: number | null;       // null = unlimited
  currentEntryCount: number;
  opensAt: Date;
  locksAt: Date;
  resolvesAt: Date;
  scoringFormulaVersion: string; // e.g. "v1_absolute_diff"
  officialDataSource: string;    // e.g. "coinbase_close"
  stateRestrictions: string[];   // jurisdiction codes to block
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Contest enriched with display-friendly fields (computed)
export interface ContestDisplay extends Contest {
  entryFeeDisplay: string;       // e.g. "$2.00"
  prizePoolDisplay: string;
  timeRemaining: string;
  isHot: boolean;                // capacity > 70% filled
}

// ── Entry ─────────────────────────────────────────────────────

export interface Entry {
  id: string;
  userId: string;
  contestId: string;
  predictionCents: number;       // user's submitted price in cents
  lockedAt: Date | null;
  status: EntryStatus;
  accuracyGapCents: number | null;  // |prediction - official| after resolution
  rank: number | null;
  payoutAmountCents: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface EntryWithUser extends Entry {
  user: Pick<User, "id" | "displayName" | "handle" | "avatarInitials" | "avatarColor">;
}

// ── Contest Resolution ────────────────────────────────────────

export interface ContestResolution {
  id: string;
  contestId: string;
  officialValueCents: number;    // resolved price in cents
  sourceSnapshot: Record<string, unknown>;
  resolvedAt: Date;
  scoringRunVersion: string;
  payoutRunVersion: string;
}

// ── Leaderboard ───────────────────────────────────────────────

export interface LeaderboardRow {
  rank: number;
  userId: string;
  displayName: string;
  handle: string;
  avatarInitials: string;
  avatarColor: string;
  predictionCents: number;
  accuracyGapCents: number | null;
  payoutAmountCents: number | null;
  isCurrentUser: boolean;
}

// ── Ledger ────────────────────────────────────────────────────

export interface LedgerAccount {
  id: string;
  userId: string | null;         // null for platform accounts
  accountType: string;
  balanceCents: number;          // snapshot/projection
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  referenceType: TransactionCategory;
  referenceId: string;           // contest entry id, payout id, etc.
  description: string;
  lines: JournalLine[];
  createdAt: Date;
  createdBy: string | null;      // operator user id for manual entries
}

export interface JournalLine {
  id: string;
  journalEntryId: string;
  ledgerAccountId: string;
  amountCents: number;           // positive = credit, negative = debit
  createdAt: Date;
}

// ── Transaction (user-facing view of ledger) ──────────────────

export interface Transaction {
  id: string;
  userId: string;
  category: TransactionCategory;
  amountCents: number;           // positive = credit, negative = debit
  status: TransactionStatus;
  description: string;
  contestId: string | null;
  referenceId: string | null;
  createdAt: Date;
}

// ── Payout ────────────────────────────────────────────────────

export interface Payout {
  id: string;
  userId: string;
  contestId: string;
  entryId: string;
  amountCents: number;
  rank: number;
  status: PayoutStatus;
  createdAt: Date;
  processedAt: Date | null;
}

// ── Profile Stats ─────────────────────────────────────────────

export interface ProfileStats {
  userId: string;
  winRate: number;               // 0.0 – 1.0
  avgAccuracyGapCents: number;
  netEarningsCents: number;
  totalEnteredCents: number;
  totalWonCents: number;
  challengeCount: number;
  globalRank: number | null;
  tier: TierLevel;
  accuracyByMarket: AccuracyByMarket[];
}

export interface AccuracyByMarket {
  marketSymbol: MarketSymbol;
  winRate: number;
  challengeCount: number;
}

// ── Challenge History Item ─────────────────────────────────────

export interface ChallengeHistoryItem {
  contestId: string;
  title: string;
  marketSymbol: MarketSymbol;
  resolvedAt: Date;
  rank: number;
  totalEntrants: number;
  accuracyGapCents: number;
  payoutAmountCents: number;
  entryFeeCents: number;
  outcome: "WIN" | "LOSS";       // WIN = paid out more than entry fee
}

// ── Admin Audit ────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  actorId: string;
  actorName: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  details: Record<string, unknown>;
  createdAt: Date;
}

// ── API Response wrappers ─────────────────────────────────────

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ── Scoring ───────────────────────────────────────────────────

export interface ScoredEntry {
  entryId: string;
  userId: string;
  predictionCents: number;
  accuracyGapCents: number;
  rank: number;
  isTied: boolean;
}

export interface PayoutCalculation {
  entryId: string;
  userId: string;
  rank: number;
  payoutAmountCents: number;
}

export interface PayoutStructure {
  contestId: string;
  totalPrizePoolCents: number;
  platformFeeCents: number;
  distributablePoolCents: number;
  payouts: PayoutCalculation[];
}
