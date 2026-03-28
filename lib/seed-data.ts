/**
 * Seed data constants — used by both prisma/seed.ts and
 * UI components that need realistic demo data before DB is wired.
 *
 * All monetary values are in CENTS.
 */

import { ContestStatus, MarketSymbol, EntryStatus, TransactionCategory, TransactionStatus } from "@/types/enums";

export const SEED_USERS = [
  {
    id: "user_jordan",
    displayName: "Jordan M.",
    email: "jordan@example.com",
    handle: "jordanm",
    avatarInitials: "JM",
    avatarColor: "#1847F5",
  },
  {
    id: "user_kiran",
    displayName: "Kiran R.",
    email: "kiran@example.com",
    handle: "kiranr",
    avatarInitials: "KR",
    avatarColor: "#5A67E8",
  },
  {
    id: "user_maisie",
    displayName: "Maisie L.",
    email: "maisie@example.com",
    handle: "maisiel",
    avatarInitials: "ML",
    avatarColor: "#0A8A5C",
  },
  {
    id: "user_dev",
    displayName: "Dev N.",
    email: "dev@example.com",
    handle: "devn",
    avatarInitials: "DN",
    avatarColor: "#C43F3F",
  },
  {
    id: "user_raj",
    displayName: "Raj P.",
    email: "raj@example.com",
    handle: "rajp",
    avatarInitials: "RP",
    avatarColor: "#8B5CF6",
  },
];

// Open contests (relative to now)
export function getOpenContests() {
  const now = new Date();
  return [
    {
      id: "contest_btc_3pm",
      title: "Bitcoin 3:00 PM Close",
      marketSymbol: MarketSymbol.BTC_USD,
      entryFeeCents: 200,
      prizePoolCents: 11200,
      status: ContestStatus.OPEN,
      capacity: 80,
      currentEntryCount: 56,
      locksAt: new Date(now.getTime() + 15 * 60 * 1000), // 15 min from now
      resolvesAt: new Date(now.getTime() + 20 * 60 * 1000),
      officialDataSource: "coinbase_close",
    },
    {
      id: "contest_eth_4pm",
      title: "Ethereum 4:00 PM Close",
      marketSymbol: MarketSymbol.ETH_USD,
      entryFeeCents: 500,
      prizePoolCents: 8500,
      status: ContestStatus.OPEN,
      capacity: 40,
      currentEntryCount: 17,
      locksAt: new Date(now.getTime() + 82 * 60 * 1000),
      resolvesAt: new Date(now.getTime() + 87 * 60 * 1000),
      officialDataSource: "coinbase_close",
    },
    {
      id: "contest_aapl_close",
      title: "Apple Inc. market close",
      marketSymbol: MarketSymbol.AAPL,
      entryFeeCents: 100,
      prizePoolCents: 3400,
      status: ContestStatus.OPEN,
      capacity: 60,
      currentEntryCount: 34,
      locksAt: new Date(now.getTime() + 165 * 60 * 1000),
      resolvesAt: new Date(now.getTime() + 170 * 60 * 1000),
      officialDataSource: "polygon_close",
    },
  ];
}

// Leaderboard for the active BTC contest
export const SEED_LEADERBOARD = [
  { rank: 1, userId: "user_kiran", displayName: "Kiran R.", handle: "kiranr", avatarInitials: "KR", avatarColor: "#5A67E8", predictionCents: 6743800, accuracyGapCents: 1750, payoutAmountCents: null, isCurrentUser: false },
  { rank: 2, userId: "user_maisie", displayName: "Maisie L.", handle: "maisiel", avatarInitials: "ML", avatarColor: "#0A8A5C", predictionCents: 6748000, accuracyGapCents: 5950, payoutAmountCents: null, isCurrentUser: false },
  { rank: 3, userId: "user_raj", displayName: "Raj P.", handle: "rajp", avatarInitials: "RP", avatarColor: "#8B5CF6", predictionCents: 6749200, accuracyGapCents: 7150, payoutAmountCents: null, isCurrentUser: false },
  { rank: 4, userId: "user_jordan", displayName: "You", handle: "jordanm", avatarInitials: "JM", avatarColor: "#1847F5", predictionCents: 6750000, accuracyGapCents: 7950, payoutAmountCents: null, isCurrentUser: true },
  { rank: 5, userId: "user_dev", displayName: "Dev N.", handle: "devn", avatarInitials: "DN", avatarColor: "#C43F3F", predictionCents: 6731200, accuracyGapCents: 10900, payoutAmountCents: null, isCurrentUser: false },
];

// Jordan's transaction history
export const SEED_TRANSACTIONS = [
  { id: "tx_1", category: TransactionCategory.PAYOUT_WIN, amountCents: 2240, status: TransactionStatus.COMPLETED, description: "BTC 3PM — 2nd place", contestId: "contest_btc_1pm", createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { id: "tx_2", category: TransactionCategory.ENTRY_FEE, amountCents: -200, status: TransactionStatus.COMPLETED, description: "BTC 3PM — entry fee", contestId: "contest_btc_1pm", createdAt: new Date(Date.now() - 2.5 * 60 * 60 * 1000) },
  { id: "tx_3", category: TransactionCategory.PAYOUT_WIN, amountCents: 4400, status: TransactionStatus.COMPLETED, description: "ETH 2PM — 1st place", contestId: "contest_eth_2pm", createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000) },
  { id: "tx_4", category: TransactionCategory.ENTRY_FEE, amountCents: -500, status: TransactionStatus.COMPLETED, description: "ETH 2PM — entry fee", contestId: "contest_eth_2pm", createdAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000) },
  { id: "tx_5", category: TransactionCategory.DEPOSIT, amountCents: 5000, status: TransactionStatus.COMPLETED, description: "Deposit via card", contestId: null, createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
];

// Jordan's challenge history
export const SEED_CHALLENGE_HISTORY = [
  { contestId: "contest_btc_3pm", title: "BTC 3PM close", marketSymbol: MarketSymbol.BTC_USD, rank: 2, totalEntrants: 56, accuracyGapCents: 7950, payoutAmountCents: 2240, entryFeeCents: 200, outcome: "WIN" as const },
  { contestId: "contest_eth_2pm", title: "ETH 2PM close", marketSymbol: MarketSymbol.ETH_USD, rank: 1, totalEntrants: 17, accuracyGapCents: 120, payoutAmountCents: 4400, entryFeeCents: 500, outcome: "WIN" as const },
  { contestId: "contest_aapl_yesterday", title: "AAPL market close", marketSymbol: MarketSymbol.AAPL, rank: 8, totalEntrants: 34, accuracyGapCents: 315, payoutAmountCents: 0, entryFeeCents: 100, outcome: "LOSS" as const },
  { contestId: "contest_btc_1pm", title: "BTC 1PM close", marketSymbol: MarketSymbol.BTC_USD, rank: 2, totalEntrants: 62, accuracyGapCents: 4400, payoutAmountCents: 1880, entryFeeCents: 200, outcome: "WIN" as const },
];

// Jordan's profile stats
export const SEED_PROFILE_STATS = {
  userId: "user_jordan",
  winRate: 0.68,
  avgAccuracyGapCents: 214,
  netEarningsCents: 8800,
  totalEnteredCents: 9400,
  totalWonCents: 18200,
  challengeCount: 22,
  globalRank: 214,
  tier: "GOLD" as const,
  accuracyByMarket: [
    { marketSymbol: MarketSymbol.BTC_USD, winRate: 0.82, challengeCount: 12 },
    { marketSymbol: MarketSymbol.ETH_USD, winRate: 0.71, challengeCount: 7 },
    { marketSymbol: MarketSymbol.AAPL, winRate: 0.55, challengeCount: 3 },
  ],
};

// Recent activity for landing page
export const SEED_ACTIVITY_FEED = [
  { avatarInitials: "KR", avatarColor: "#5A67E8", name: "Kiran R.", description: "won the BTC 2PM challenge with a $138 accuracy margin", amountCents: 4400 },
  { avatarInitials: "ML", avatarColor: "#0A8A5C", name: "Maisie L.", description: "ranked #1 in the AAPL close challenge", amountCents: 7800 },
  { avatarInitials: "DN", avatarColor: "#C43F3F", name: "Dev N.", description: "placed top 3 in 4 consecutive challenges", amountCents: 2200 },
];
