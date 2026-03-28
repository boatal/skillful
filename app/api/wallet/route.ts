/**
 * GET /api/wallet
 * Returns the current user's wallet summary and transaction history.
 *
 * In production: authenticate user + query ledger service
 */

import { NextResponse } from "next/server";
import {
  SEED_TRANSACTIONS,
  SEED_PROFILE_STATS,
} from "@/lib/seed-data";
import type { ApiResponse, WalletSummary } from "@/types/domain";

export async function GET() {
  try {
    // TODO: Replace with real auth + ledger query
    // const user = await requireAuth();
    // const summary = await ledgerService.getWalletSummary(user.id);
    // const transactions = await transactionService.getRecentTransactions(user.id);

    const summary: WalletSummary = {
      userId: "user_jordan",
      availableBalanceCents: 4850,
      pendingBalanceCents: 0,
      totalWonCents: SEED_PROFILE_STATS.totalWonCents,
      totalEnteredCents: SEED_PROFILE_STATS.totalEnteredCents,
      netPnlCents: SEED_PROFILE_STATS.netEarningsCents,
    };

    return NextResponse.json<ApiResponse<{ summary: WalletSummary; transactions: typeof SEED_TRANSACTIONS }>>({
      success: true,
      data: {
        summary,
        transactions: SEED_TRANSACTIONS,
      },
    });
  } catch (error) {
    console.error("[GET /api/wallet]", error);
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Failed to fetch wallet" },
      { status: 500 }
    );
  }
}
