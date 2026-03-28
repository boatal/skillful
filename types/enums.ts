// ============================================================
// SHARED ENUMS — source of truth for all agents
// All contest states, transaction types, and status values
// must use these enums. Do not create alternates elsewhere.
// ============================================================

export enum ContestStatus {
  DRAFT = "DRAFT",
  SCHEDULED = "SCHEDULED",
  OPEN = "OPEN",
  LOCKED = "LOCKED",
  RESOLVING = "RESOLVING",
  RESOLVED = "RESOLVED",
  VOIDED = "VOIDED",
  CANCELED = "CANCELED",
}

export enum ContestType {
  CLOSEST_PREDICTION = "CLOSEST_PREDICTION",
}

export enum MarketSymbol {
  BTC_USD = "BTC_USD",
  ETH_USD = "ETH_USD",
  AAPL = "AAPL",
  SOL_USD = "SOL_USD",
  SPY = "SPY",
}

export enum EntryStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  LOCKED = "LOCKED",
  SCORED = "SCORED",
  PAID = "PAID",
  REFUNDED = "REFUNDED",
  VOIDED = "VOIDED",
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
  OPERATOR = "OPERATOR",
}

export enum AccountStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
  BANNED = "BANNED",
  PENDING_VERIFICATION = "PENDING_VERIFICATION",
}

export enum VerificationStatus {
  UNVERIFIED = "UNVERIFIED",
  PENDING = "PENDING",
  VERIFIED = "VERIFIED",
  REJECTED = "REJECTED",
}

export enum RiskStatus {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  BLOCKED = "BLOCKED",
}

// Ledger / Transaction types
export enum LedgerAccountType {
  USER_AVAILABLE = "USER_AVAILABLE",
  USER_PENDING = "USER_PENDING",
  PLATFORM_REVENUE = "PLATFORM_REVENUE",
  PRIZE_POOL = "PRIZE_POOL",
  ESCROW = "ESCROW",
}

export enum TransactionCategory {
  ENTRY_FEE = "ENTRY_FEE",
  PAYOUT_WIN = "PAYOUT_WIN",
  DEPOSIT = "DEPOSIT",
  WITHDRAWAL = "WITHDRAWAL",
  REFUND = "REFUND",
  VOID_RETURN = "VOID_RETURN",
  PLATFORM_FEE = "PLATFORM_FEE",
  ADJUSTMENT = "ADJUSTMENT",
}

export enum TransactionStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  REVERSED = "REVERSED",
}

export enum PayoutStatus {
  PENDING = "PENDING",
  CALCULATED = "CALCULATED",
  APPROVED = "APPROVED",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  HELD = "HELD",
}

export enum TierLevel {
  BRONZE = "BRONZE",
  SILVER = "SILVER",
  GOLD = "GOLD",
  PLATINUM = "PLATINUM",
}

// Admin audit action types
export enum AuditAction {
  CONTEST_CREATED = "CONTEST_CREATED",
  CONTEST_UPDATED = "CONTEST_UPDATED",
  CONTEST_OPENED = "CONTEST_OPENED",
  CONTEST_LOCKED = "CONTEST_LOCKED",
  CONTEST_RESOLVED = "CONTEST_RESOLVED",
  CONTEST_VOIDED = "CONTEST_VOIDED",
  CONTEST_CANCELED = "CONTEST_CANCELED",
  USER_SUSPENDED = "USER_SUSPENDED",
  USER_BANNED = "USER_BANNED",
  USER_VERIFIED = "USER_VERIFIED",
  PAYOUT_APPROVED = "PAYOUT_APPROVED",
  PAYOUT_HELD = "PAYOUT_HELD",
  MANUAL_ADJUSTMENT = "MANUAL_ADJUSTMENT",
  REFUND_ISSUED = "REFUND_ISSUED",
  ENTRY_VOIDED = "ENTRY_VOIDED",
}

export enum AuditEntityType {
  USER = "USER",
  CONTEST = "CONTEST",
  ENTRY = "ENTRY",
  TRANSACTION = "TRANSACTION",
  PAYOUT = "PAYOUT",
  LEDGER_ENTRY = "LEDGER_ENTRY",
}
