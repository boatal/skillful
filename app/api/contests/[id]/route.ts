/**
 * GET /api/contests/:id
 * Returns a single contest by ID.
 */

import { NextResponse } from "next/server";
import { getOpenContests } from "@/lib/seed-data";
import type { ApiResponse } from "@/types/domain";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // TODO: Replace with DB query: contestService.getContestById(id)
    const contests = getOpenContests();
    const contest = contests.find((c) => c.id === id) ?? contests[0]; // fallback for demo

    if (!contest) {
      return NextResponse.json<ApiResponse<never>>(
        { success: false, error: "Contest not found" },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<typeof contest>>({
      success: true,
      data: contest,
    });
  } catch (error) {
    console.error("[GET /api/contests/:id]", error);
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Failed to fetch contest" },
      { status: 500 }
    );
  }
}
