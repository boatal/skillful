/**
 * POST /api/entries
 * Submit a prediction entry for a contest.
 *
 * Request body: { contestId: string, predictionCents: number }
 * Returns: { entryId: string, status: EntryStatus }
 *
 * In production, this must:
 * 1. Authenticate the user (auth adapter)
 * 2. Validate jurisdiction (geolocation adapter)
 * 3. Check wallet balance (ledger service)
 * 4. Validate contest is OPEN and not full
 * 5. Prevent duplicate entries (unique constraint)
 * 6. Record entry fee via ledger service
 * 7. Create the Entry record
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse } from "@/types/domain";
import { EntryStatus } from "@/types/enums";

const EntrySchema = z.object({
  contestId: z.string().min(1),
  predictionCents: z.number().int().positive().min(1).max(10_000_000_00), // max $10M
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = EntrySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json<ApiResponse<never>>(
        { success: false, error: "Invalid request body", code: "VALIDATION_ERROR" },
        { status: 400 }
      );
    }

    const { contestId, predictionCents } = parsed.data;

    // TODO: Implement real entry logic
    // const user = await requireAuth(); // from auth adapter
    // const jurisdictionOk = await geolocationAdapter.checkJurisdiction(request.headers.get('x-forwarded-for'));
    // const contest = await contestService.getContestById(contestId);
    // if (contest.status !== ContestStatus.OPEN) throw new Error('Contest is not open');
    // await ledgerService.recordEntryFee(user.id, contestId, ...);
    // const entry = await entryService.createEntry(user.id, contestId, predictionCents);

    // STUB: Return a mock successful entry
    const stubEntry = {
      id: `entry_stub_${Date.now()}`,
      userId: "user_jordan",
      contestId,
      predictionCents,
      status: EntryStatus.CONFIRMED,
      createdAt: new Date(),
    };

    return NextResponse.json<ApiResponse<typeof stubEntry>>(
      { success: true, data: stubEntry },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/entries]", error);
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Failed to submit entry" },
      { status: 500 }
    );
  }
}
