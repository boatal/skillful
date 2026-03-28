/**
 * GET /api/contests
 * Returns all open contests for the lobby.
 *
 * In production, replace seed data with real DB queries.
 */

import { NextResponse } from "next/server";
import { getOpenContests } from "@/lib/seed-data";
import type { ApiResponse } from "@/types/domain";

export async function GET() {
  try {
    // TODO: Replace with real DB query via modules/contests/contest.service.ts
    // const contests = await getOpenContests();
    const contests = getOpenContests();

    return NextResponse.json<ApiResponse<typeof contests>>({
      success: true,
      data: contests,
    });
  } catch (error) {
    console.error("[GET /api/contests]", error);
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Failed to fetch contests" },
      { status: 500 }
    );
  }
}
