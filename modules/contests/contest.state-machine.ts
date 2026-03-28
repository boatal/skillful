// modules/contests/contest.state-machine.ts
// Defines valid contest status transitions for the EdgeIQ state machine.

import { ContestStatus } from "../../types/enums";

/**
 * All valid one-step transitions in the contest lifecycle.
 *
 * Normal flow:  DRAFT → SCHEDULED → OPEN → LOCKED → RESOLVING → RESOLVED
 * Cancellation: DRAFT → CANCELED, SCHEDULED → CANCELED
 * Voiding:      OPEN → VOIDED, LOCKED → VOIDED
 */
export const VALID_TRANSITIONS: Record<ContestStatus, ContestStatus[]> = {
  [ContestStatus.DRAFT]:     [ContestStatus.SCHEDULED, ContestStatus.CANCELED],
  [ContestStatus.SCHEDULED]: [ContestStatus.OPEN,      ContestStatus.CANCELED],
  [ContestStatus.OPEN]:      [ContestStatus.LOCKED,    ContestStatus.VOIDED],
  [ContestStatus.LOCKED]:    [ContestStatus.RESOLVING, ContestStatus.VOIDED],
  [ContestStatus.RESOLVING]: [ContestStatus.RESOLVED],
  [ContestStatus.RESOLVED]:  [],
  [ContestStatus.VOIDED]:    [],
  [ContestStatus.CANCELED]:  [],
};

/**
 * Returns true if the transition from `from` to `to` is permitted.
 */
export function isValidTransition(from: ContestStatus, to: ContestStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}

/**
 * Returns the next status in the happy-path lifecycle, or null if the
 * contest has reached a terminal state (RESOLVED, VOIDED, CANCELED).
 */
export function getNextStatus(current: ContestStatus): ContestStatus | null {
  const happy: Partial<Record<ContestStatus, ContestStatus>> = {
    [ContestStatus.DRAFT]:     ContestStatus.SCHEDULED,
    [ContestStatus.SCHEDULED]: ContestStatus.OPEN,
    [ContestStatus.OPEN]:      ContestStatus.LOCKED,
    [ContestStatus.LOCKED]:    ContestStatus.RESOLVING,
    [ContestStatus.RESOLVING]: ContestStatus.RESOLVED,
  };
  return happy[current] ?? null;
}
