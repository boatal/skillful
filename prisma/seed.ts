// prisma/seed.ts
// Seed file for EdgeIQ demo data
// Run with: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts

// Note: seed.ts uses PrismaPg adapter for Prisma 7 compatibility
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" });
const db = new PrismaClient({ adapter } as never);

// ── Time helpers ──────────────────────────────────────────────

const now = new Date("2026-03-27T15:00:00Z"); // 3PM UTC as "now" anchor

function hoursAgo(h: number): Date {
  return new Date(now.getTime() - h * 60 * 60 * 1000);
}

function minsFromNow(m: number): Date {
  return new Date(now.getTime() + m * 60 * 1000);
}

function hoursFromNow(h: number): Date {
  return new Date(now.getTime() + h * 60 * 60 * 1000);
}

// ── ID constants (deterministic for relations) ─────────────────

// Users
const USER_JORDAN   = "user_jordan_001";
const USER_KIRAN    = "user_kiran_002";
const USER_MAISIE   = "user_maisie_003";
const USER_DEV      = "user_dev_004";
const USER_RAJ      = "user_raj_005";
const USER_ALEX     = "user_alex_006";
const USER_SAM      = "user_sam_007";
const USER_ADMIN    = "user_admin_008";

// Contests
const CONTEST_BTC_3PM   = "contest_btc_3pm";
const CONTEST_ETH_4PM   = "contest_eth_4pm";
const CONTEST_AAPL_3H   = "contest_aapl_3h";
const CONTEST_BTC_1PM   = "contest_btc_1pm_resolved";
const CONTEST_ETH_2PM   = "contest_eth_2pm_resolved";

// Ledger accounts
const LEDGER_JORDAN   = "ledger_jordan_avail";
const LEDGER_KIRAN    = "ledger_kiran_avail";
const LEDGER_MAISIE   = "ledger_maisie_avail";
const LEDGER_DEV      = "ledger_dev_avail";
const LEDGER_RAJ      = "ledger_raj_avail";
const LEDGER_ALEX     = "ledger_alex_avail";
const LEDGER_SAM      = "ledger_sam_avail";
const LEDGER_ADMIN    = "ledger_admin_avail";
const LEDGER_PLATFORM_REVENUE = "ledger_platform_revenue";
const LEDGER_PRIZE_POOL       = "ledger_prize_pool";

async function main() {
  console.log("Seeding EdgeIQ demo data...");

  await db.$transaction(async (tx) => {

    // ── 1. Users ─────────────────────────────────────────────

    const users = [
      {
        id: USER_JORDAN,
        email: "jordan@example.com",
        displayName: "Jordan M.",
        handle: "jordanm",
        avatarInitials: "JM",
        avatarColor: "#1847F5",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
      {
        id: USER_KIRAN,
        email: "kiran@example.com",
        displayName: "Kiran R.",
        handle: "kiranr",
        avatarInitials: "KR",
        avatarColor: "#5A67E8",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
      {
        id: USER_MAISIE,
        email: "maisie@example.com",
        displayName: "Maisie L.",
        handle: "maisiel",
        avatarInitials: "ML",
        avatarColor: "#0A8A5C",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "CA",
      },
      {
        id: USER_DEV,
        email: "dev@example.com",
        displayName: "Dev N.",
        handle: "devn",
        avatarInitials: "DN",
        avatarColor: "#C43F3F",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
      {
        id: USER_RAJ,
        email: "raj@example.com",
        displayName: "Raj P.",
        handle: "rajp",
        avatarInitials: "RP",
        avatarColor: "#8B5CF6",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
      {
        id: USER_ALEX,
        email: "alex@example.com",
        displayName: "Alex B.",
        handle: "alexb",
        avatarInitials: "AB",
        avatarColor: "#E57C13",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "UNVERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
      {
        id: USER_SAM,
        email: "sam@example.com",
        displayName: "Sam T.",
        handle: "samt",
        avatarInitials: "ST",
        avatarColor: "#2D8B6E",
        role: "USER",
        accountStatus: "ACTIVE",
        verificationStatus: "UNVERIFIED",
        riskStatus: "LOW",
        jurisdiction: "AU",
      },
      {
        id: USER_ADMIN,
        email: "admin@edgeiq.io",
        displayName: "Admin User",
        handle: "admin",
        avatarInitials: "AD",
        avatarColor: "#1847F5",
        role: "ADMIN",
        accountStatus: "ACTIVE",
        verificationStatus: "VERIFIED",
        riskStatus: "LOW",
        jurisdiction: "US",
      },
    ];

    for (const user of users) {
      await tx.user.upsert({
        where: { id: user.id },
        update: user,
        create: user,
      });
    }
    console.log(`  Created ${users.length} users`);

    // ── 2. Ledger Accounts ────────────────────────────────────

    const ledgerAccounts = [
      { id: LEDGER_JORDAN,  userId: USER_JORDAN,  accountType: "USER_AVAILABLE", balanceCents: 4850 },
      { id: LEDGER_KIRAN,   userId: USER_KIRAN,   accountType: "USER_AVAILABLE", balanceCents: 12000 },
      { id: LEDGER_MAISIE,  userId: USER_MAISIE,  accountType: "USER_AVAILABLE", balanceCents: 8500 },
      { id: LEDGER_DEV,     userId: USER_DEV,     accountType: "USER_AVAILABLE", balanceCents: 3000 },
      { id: LEDGER_RAJ,     userId: USER_RAJ,     accountType: "USER_AVAILABLE", balanceCents: 6200 },
      { id: LEDGER_ALEX,    userId: USER_ALEX,    accountType: "USER_AVAILABLE", balanceCents: 2000 },
      { id: LEDGER_SAM,     userId: USER_SAM,     accountType: "USER_AVAILABLE", balanceCents: 1500 },
      { id: LEDGER_ADMIN,   userId: USER_ADMIN,   accountType: "USER_AVAILABLE", balanceCents: 0 },
      // Platform accounts — userId null
      { id: LEDGER_PLATFORM_REVENUE, userId: null, accountType: "PLATFORM_REVENUE", balanceCents: 45600 },
      { id: LEDGER_PRIZE_POOL,       userId: null, accountType: "PRIZE_POOL",       balanceCents: 120000 },
    ];

    for (const acct of ledgerAccounts) {
      await tx.ledgerAccount.upsert({
        where: { id: acct.id },
        update: acct,
        create: acct,
      });
    }
    console.log(`  Created ${ledgerAccounts.length} ledger accounts`);

    // ── 3. Contests ───────────────────────────────────────────

    const contests = [
      // OPEN contests
      {
        id: CONTEST_BTC_3PM,
        title: "Bitcoin 3:00 PM Close",
        marketSymbol: "BTC_USD",
        contestType: "CLOSEST_PREDICTION",
        entryFeeCents: 200,
        prizePoolCents: 56 * 200, // 56 entered
        platformFeePct: 0.1,
        status: "OPEN",
        capacity: 80,
        opensAt: hoursAgo(1),
        locksAt: minsFromNow(15),
        resolvesAt: minsFromNow(60),
        scoringFormulaVersion: "v1_absolute_diff",
        officialDataSource: "coinbase_close",
        stateRestrictions: [],
        metadata: { entryCount: 56 },
      },
      {
        id: CONTEST_ETH_4PM,
        title: "Ethereum 4:00 PM Close",
        marketSymbol: "ETH_USD",
        contestType: "CLOSEST_PREDICTION",
        entryFeeCents: 500,
        prizePoolCents: 17 * 500, // 17 entered
        platformFeePct: 0.1,
        status: "OPEN",
        capacity: 40,
        opensAt: hoursAgo(1),
        locksAt: minsFromNow(82),
        resolvesAt: minsFromNow(120),
        scoringFormulaVersion: "v1_absolute_diff",
        officialDataSource: "coinbase_close",
        stateRestrictions: [],
        metadata: { entryCount: 17 },
      },
      {
        id: CONTEST_AAPL_3H,
        title: "Apple Inc. market close",
        marketSymbol: "AAPL",
        contestType: "CLOSEST_PREDICTION",
        entryFeeCents: 100,
        prizePoolCents: 34 * 100, // 34 entered
        platformFeePct: 0.1,
        status: "OPEN",
        capacity: 60,
        opensAt: hoursAgo(2),
        locksAt: hoursFromNow(3),
        resolvesAt: hoursFromNow(4),
        scoringFormulaVersion: "v1_absolute_diff",
        officialDataSource: "polygon_close",
        stateRestrictions: [],
        metadata: { entryCount: 34 },
      },
      // RESOLVED contests
      {
        id: CONTEST_BTC_1PM,
        title: "Bitcoin 1:00 PM Close",
        marketSymbol: "BTC_USD",
        contestType: "CLOSEST_PREDICTION",
        entryFeeCents: 200,
        prizePoolCents: 62 * 200, // 62 total entries (named 3 + 59 others)
        platformFeePct: 0.1,
        status: "RESOLVED",
        capacity: 100,
        opensAt: hoursAgo(4),
        locksAt: hoursAgo(2),
        resolvesAt: hoursAgo(2),
        scoringFormulaVersion: "v1_absolute_diff",
        officialDataSource: "coinbase_close",
        stateRestrictions: [],
        metadata: { entryCount: 62 },
      },
      {
        id: CONTEST_ETH_2PM,
        title: "Ethereum 2:00 PM Close",
        marketSymbol: "ETH_USD",
        contestType: "CLOSEST_PREDICTION",
        entryFeeCents: 500,
        prizePoolCents: 17 * 500, // 17 total entries (named 2 + 15 others)
        platformFeePct: 0.1,
        status: "RESOLVED",
        capacity: 40,
        opensAt: hoursAgo(5),
        locksAt: hoursAgo(3),
        resolvesAt: hoursAgo(1),
        scoringFormulaVersion: "v1_absolute_diff",
        officialDataSource: "coinbase_close",
        stateRestrictions: [],
        metadata: { entryCount: 17 },
      },
    ];

    for (const contest of contests) {
      await tx.contest.upsert({
        where: { id: contest.id },
        update: contest,
        create: contest,
      });
    }
    console.log(`  Created ${contests.length} contests`);

    // ── 4. Contest Resolutions ────────────────────────────────

    const resolutions = [
      {
        id: "res_btc_1pm",
        contestId: CONTEST_BTC_1PM,
        officialValueCents: 6742150, // $67,421.50
        sourceSnapshot: { source: "coinbase_close", symbol: "BTC-USD", timestamp: hoursAgo(2).toISOString(), rawValue: 67421.50 },
        resolvedAt: hoursAgo(2),
        scoringRunVersion: "v1_absolute_diff",
        payoutRunVersion: "v1_top3",
      },
      {
        id: "res_eth_2pm",
        contestId: CONTEST_ETH_2PM,
        officialValueCents: 352140, // $3,521.40
        sourceSnapshot: { source: "coinbase_close", symbol: "ETH-USD", timestamp: hoursAgo(1).toISOString(), rawValue: 3521.40 },
        resolvedAt: hoursAgo(1),
        scoringRunVersion: "v1_absolute_diff",
        payoutRunVersion: "v1_top3",
      },
    ];

    for (const res of resolutions) {
      await tx.contestResolution.upsert({
        where: { contestId: res.contestId },
        update: res,
        create: res,
      });
    }
    console.log(`  Created ${resolutions.length} contest resolutions`);

    // ── 5. Entries for resolved BTC 1PM ──────────────────────
    // Official value: $67,421.50 (6742150 cents)
    // Jordan rank #2, Kiran #1, Maisie #3, + 59 others

    const BTC_OFFICIAL = 6742150;

    const btcNamedEntries = [
      {
        id: "entry_btc1pm_kiran",
        userId: USER_KIRAN,
        contestId: CONTEST_BTC_1PM,
        predictionCents: 6742200, // $0.50 off — rank 1
        lockedAt: hoursAgo(2),
        status: "PAID",
        accuracyGapCents: Math.abs(6742200 - BTC_OFFICIAL),
        rank: 1,
        payoutAmountCents: Math.round(62 * 200 * 0.9 * 0.6), // ~$6,696 * 0.6
      },
      {
        id: "entry_btc1pm_jordan",
        userId: USER_JORDAN,
        contestId: CONTEST_BTC_1PM,
        predictionCents: 6741900, // $2.50 off — rank 2
        lockedAt: hoursAgo(2),
        status: "PAID",
        accuracyGapCents: Math.abs(6741900 - BTC_OFFICIAL),
        rank: 2,
        payoutAmountCents: 2240, // $22.40 matches transaction seed
      },
      {
        id: "entry_btc1pm_maisie",
        userId: USER_MAISIE,
        contestId: CONTEST_BTC_1PM,
        predictionCents: 6745000, // $28.50 off — rank 3
        lockedAt: hoursAgo(2),
        status: "PAID",
        accuracyGapCents: Math.abs(6745000 - BTC_OFFICIAL),
        rank: 3,
        payoutAmountCents: Math.round(62 * 200 * 0.9 * 0.1),
      },
    ];

    for (const entry of btcNamedEntries) {
      await tx.entry.upsert({
        where: { userId_contestId: { userId: entry.userId, contestId: entry.contestId } },
        update: entry,
        create: entry,
      });
    }

    // 59 additional entries for BTC 1PM (filler)
    const otherUserIds = [USER_DEV, USER_RAJ, USER_ALEX, USER_SAM];
    for (let i = 0; i < 59; i++) {
      const fakeUserId = `fake_user_btc1pm_${i.toString().padStart(3, "0")}`;
      const prediction = BTC_OFFICIAL + (Math.round((i - 30) * 500)); // spread around official
      const gap = Math.abs(prediction - BTC_OFFICIAL);
      const entryId = `entry_btc1pm_fake_${i.toString().padStart(3, "0")}`;

      // Create a minimal fake user for FK integrity
      await tx.user.upsert({
        where: { id: fakeUserId },
        update: {},
        create: {
          id: fakeUserId,
          email: `fakebtc${i}@example.com`,
          displayName: `Player ${i + 4}`,
          handle: `player_btc${i}`,
          avatarInitials: "PL",
          avatarColor: "#888888",
          role: "USER",
          accountStatus: "ACTIVE",
          verificationStatus: "UNVERIFIED",
          riskStatus: "LOW",
        },
      });

      await tx.entry.upsert({
        where: { userId_contestId: { userId: fakeUserId, contestId: CONTEST_BTC_1PM } },
        update: {},
        create: {
          id: entryId,
          userId: fakeUserId,
          contestId: CONTEST_BTC_1PM,
          predictionCents: prediction,
          lockedAt: hoursAgo(2),
          status: "SCORED",
          accuracyGapCents: gap,
          rank: i + 4, // ranks 4+
          payoutAmountCents: null,
        },
      });
    }
    console.log("  Created entries for BTC 1PM (3 named + 59 filler)");

    // ── 6. Entries for resolved ETH 2PM ──────────────────────
    // Official value: $3,521.40 (352140 cents)
    // Jordan rank #1, Kiran #2, + 15 others

    const ETH_OFFICIAL = 352140;

    const ethNamedEntries = [
      {
        id: "entry_eth2pm_jordan",
        userId: USER_JORDAN,
        contestId: CONTEST_ETH_2PM,
        predictionCents: 352100, // $0.40 off — rank 1
        lockedAt: hoursAgo(3),
        status: "PAID",
        accuracyGapCents: Math.abs(352100 - ETH_OFFICIAL),
        rank: 1,
        payoutAmountCents: 4400, // $44.00 matches transaction seed
      },
      {
        id: "entry_eth2pm_kiran",
        userId: USER_KIRAN,
        contestId: CONTEST_ETH_2PM,
        predictionCents: 352500, // $3.60 off — rank 2
        lockedAt: hoursAgo(3),
        status: "PAID",
        accuracyGapCents: Math.abs(352500 - ETH_OFFICIAL),
        rank: 2,
        payoutAmountCents: Math.round(17 * 500 * 0.9 * 0.3),
      },
    ];

    for (const entry of ethNamedEntries) {
      await tx.entry.upsert({
        where: { userId_contestId: { userId: entry.userId, contestId: entry.contestId } },
        update: entry,
        create: entry,
      });
    }

    // 15 additional entries for ETH 2PM (filler)
    for (let i = 0; i < 15; i++) {
      const fakeUserId = `fake_user_eth2pm_${i.toString().padStart(3, "0")}`;
      const prediction = ETH_OFFICIAL + (Math.round((i - 7) * 200));
      const gap = Math.abs(prediction - ETH_OFFICIAL);
      const entryId = `entry_eth2pm_fake_${i.toString().padStart(3, "0")}`;

      await tx.user.upsert({
        where: { id: fakeUserId },
        update: {},
        create: {
          id: fakeUserId,
          email: `fakeeth${i}@example.com`,
          displayName: `Player E${i + 3}`,
          handle: `player_eth${i}`,
          avatarInitials: "PE",
          avatarColor: "#999999",
          role: "USER",
          accountStatus: "ACTIVE",
          verificationStatus: "UNVERIFIED",
          riskStatus: "LOW",
        },
      });

      await tx.entry.upsert({
        where: { userId_contestId: { userId: fakeUserId, contestId: CONTEST_ETH_2PM } },
        update: {},
        create: {
          id: entryId,
          userId: fakeUserId,
          contestId: CONTEST_ETH_2PM,
          predictionCents: prediction,
          lockedAt: hoursAgo(3),
          status: "SCORED",
          accuracyGapCents: gap,
          rank: i + 3,
          payoutAmountCents: null,
        },
      });
    }
    console.log("  Created entries for ETH 2PM (2 named + 15 filler)");

    // ── 7. Payouts for named winners ──────────────────────────

    const payouts = [
      // BTC 1PM
      {
        id: "payout_btc1pm_kiran",
        userId: USER_KIRAN,
        contestId: CONTEST_BTC_1PM,
        entryId: "entry_btc1pm_kiran",
        amountCents: Math.round(62 * 200 * 0.9 * 0.6),
        rank: 1,
        status: "COMPLETED",
        processedAt: hoursAgo(1.8),
      },
      {
        id: "payout_btc1pm_jordan",
        userId: USER_JORDAN,
        contestId: CONTEST_BTC_1PM,
        entryId: "entry_btc1pm_jordan",
        amountCents: 2240,
        rank: 2,
        status: "COMPLETED",
        processedAt: hoursAgo(1.8),
      },
      {
        id: "payout_btc1pm_maisie",
        userId: USER_MAISIE,
        contestId: CONTEST_BTC_1PM,
        entryId: "entry_btc1pm_maisie",
        amountCents: Math.round(62 * 200 * 0.9 * 0.1),
        rank: 3,
        status: "COMPLETED",
        processedAt: hoursAgo(1.8),
      },
      // ETH 2PM
      {
        id: "payout_eth2pm_jordan",
        userId: USER_JORDAN,
        contestId: CONTEST_ETH_2PM,
        entryId: "entry_eth2pm_jordan",
        amountCents: 4400,
        rank: 1,
        status: "COMPLETED",
        processedAt: hoursAgo(0.8),
      },
      {
        id: "payout_eth2pm_kiran",
        userId: USER_KIRAN,
        contestId: CONTEST_ETH_2PM,
        entryId: "entry_eth2pm_kiran",
        amountCents: Math.round(17 * 500 * 0.9 * 0.3),
        rank: 2,
        status: "COMPLETED",
        processedAt: hoursAgo(0.8),
      },
    ];

    for (const payout of payouts) {
      await tx.payout.upsert({
        where: { entryId: payout.entryId },
        update: payout,
        create: payout,
      });
    }
    console.log(`  Created ${payouts.length} payouts`);

    // ── 8. Transactions for Jordan ────────────────────────────

    // today 2PM = 1 hour ago from 3PM anchor
    // today 1:38PM = ~82 mins ago
    // today 1:01PM = ~119 mins ago
    // today 12:46PM = ~134 mins ago
    // yesterday = 27 hours ago

    const jordanTransactions = [
      {
        id: "txn_jordan_eth2pm_win",
        userId: USER_JORDAN,
        category: "PAYOUT_WIN",
        amountCents: 4400,   // +$44.00
        status: "COMPLETED",
        description: "Payout: Ethereum 2:00 PM Close — Rank #1",
        contestId: CONTEST_ETH_2PM,
        referenceId: "payout_eth2pm_jordan",
        createdAt: hoursAgo(1),
      },
      {
        id: "txn_jordan_eth2pm_fee",
        userId: USER_JORDAN,
        category: "ENTRY_FEE",
        amountCents: -500,   // -$5.00
        status: "COMPLETED",
        description: "Entry fee: Ethereum 2:00 PM Close",
        contestId: CONTEST_ETH_2PM,
        referenceId: "entry_eth2pm_jordan",
        createdAt: new Date(now.getTime() - 82 * 60 * 1000),
      },
      {
        id: "txn_jordan_btc1pm_win",
        userId: USER_JORDAN,
        category: "PAYOUT_WIN",
        amountCents: 2240,   // +$22.40
        status: "COMPLETED",
        description: "Payout: Bitcoin 1:00 PM Close — Rank #2",
        contestId: CONTEST_BTC_1PM,
        referenceId: "payout_btc1pm_jordan",
        createdAt: new Date(now.getTime() - 119 * 60 * 1000),
      },
      {
        id: "txn_jordan_btc1pm_fee",
        userId: USER_JORDAN,
        category: "ENTRY_FEE",
        amountCents: -200,   // -$2.00
        status: "COMPLETED",
        description: "Entry fee: Bitcoin 1:00 PM Close",
        contestId: CONTEST_BTC_1PM,
        referenceId: "entry_btc1pm_jordan",
        createdAt: new Date(now.getTime() - 134 * 60 * 1000),
      },
      {
        id: "txn_jordan_deposit",
        userId: USER_JORDAN,
        category: "DEPOSIT",
        amountCents: 5000,   // +$50.00
        status: "COMPLETED",
        description: "Deposit",
        contestId: null,
        referenceId: null,
        createdAt: hoursAgo(27), // yesterday
      },
    ];

    for (const txn of jordanTransactions) {
      await tx.transaction.upsert({
        where: { id: txn.id },
        update: txn,
        create: txn,
      });
    }
    console.log(`  Created ${jordanTransactions.length} transactions for Jordan`);

  }); // end $transaction

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
