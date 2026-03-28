/**
 * GET /api/profile
 * Returns the current user's profile stats and challenge history.
 */

import { NextResponse } from "next/server";
import {
  SEED_PROFILE_STATS,
  SEED_CHALLENGE_HISTORY,
  SEED_USERS,
} from "@/lib/seed-data";
import type { ApiResponse } from "@/types/domain";

export async function GET() {
  try {
    // TODO: Replace with auth + userService.getProfileStats(userId)
    const user = SEED_USERS[0]; // Jordan

    return NextResponse.json({
      success: true,
      data: {
        user,
        stats: SEED_PROFILE_STATS,
        history: SEED_CHALLENGE_HISTORY,
      },
    } satisfies ApiResponse<{
      user: typeof user;
      stats: typeof SEED_PROFILE_STATS;
      history: typeof SEED_CHALLENGE_HISTORY;
    }>);
  } catch (error) {
    console.error("[GET /api/profile]", error);
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}
