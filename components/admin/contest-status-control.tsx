"use client";

import { useState } from "react";
import { ContestStatus } from "@/types/enums";
import { StatusPill } from "@/components/ui/status-pill";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Valid state machine transitions
const VALID_TRANSITIONS: Partial<Record<ContestStatus, ContestStatus[]>> = {
  [ContestStatus.DRAFT]: [ContestStatus.SCHEDULED, ContestStatus.OPEN, ContestStatus.CANCELED],
  [ContestStatus.SCHEDULED]: [ContestStatus.OPEN, ContestStatus.CANCELED],
  [ContestStatus.OPEN]: [ContestStatus.LOCKED, ContestStatus.CANCELED, ContestStatus.VOIDED],
  [ContestStatus.LOCKED]: [ContestStatus.RESOLVING, ContestStatus.VOIDED, ContestStatus.CANCELED],
  [ContestStatus.RESOLVING]: [ContestStatus.RESOLVED, ContestStatus.VOIDED],
};

const TRANSITION_LABELS: Partial<Record<ContestStatus, string>> = {
  [ContestStatus.SCHEDULED]: "Schedule",
  [ContestStatus.OPEN]: "Open",
  [ContestStatus.LOCKED]: "Lock",
  [ContestStatus.RESOLVING]: "Begin Resolving",
  [ContestStatus.RESOLVED]: "Mark Resolved",
  [ContestStatus.VOIDED]: "Void Contest",
  [ContestStatus.CANCELED]: "Cancel Contest",
};

const DESTRUCTIVE_STATES = new Set([ContestStatus.VOIDED, ContestStatus.CANCELED]);

interface ContestStatusControlProps {
  contestId: string;
  currentStatus: ContestStatus;
  onStatusChange?: (contestId: string, newStatus: ContestStatus) => void;
}

export function ContestStatusControl({
  contestId,
  currentStatus,
  onStatusChange,
}: ContestStatusControlProps) {
  const [confirming, setConfirming] = useState<ContestStatus | null>(null);

  const transitions = VALID_TRANSITIONS[currentStatus] ?? [];

  function handleClick(target: ContestStatus) {
    setConfirming(target);
  }

  function handleConfirm() {
    if (!confirming) return;
    onStatusChange?.(contestId, confirming);
    setConfirming(null);
  }

  function handleCancel() {
    setConfirming(null);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-[11px] text-ink3 uppercase tracking-wide font-semibold">
          Current Status
        </span>
        <StatusPill status={currentStatus} />
      </div>

      {transitions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-ink3 uppercase tracking-wide font-semibold mr-1">
            Transition to:
          </span>
          {transitions.map((target) => {
            const isDestructive = DESTRUCTIVE_STATES.has(target);
            return (
              <Button
                key={target}
                variant={isDestructive ? "danger" : "ghost"}
                size="sm"
                onClick={() => handleClick(target)}
                className={cn(
                  !isDestructive && "border-border2"
                )}
              >
                {TRANSITION_LABELS[target] ?? target}
              </Button>
            );
          })}
        </div>
      )}

      {transitions.length === 0 && (
        <p className="text-xs text-ink3 italic">
          No further transitions available for this status.
        </p>
      )}

      {/* Confirmation dialog */}
      {confirming && (
        <div
          className={cn(
            "mt-1 p-3 rounded-r8 border text-sm",
            DESTRUCTIVE_STATES.has(confirming)
              ? "bg-danger2 border-danger/20"
              : "bg-surface border-border"
          )}
        >
          {DESTRUCTIVE_STATES.has(confirming) && (
            <p className="text-danger text-xs font-semibold mb-1 uppercase tracking-wide">
              Warning — Destructive Action
            </p>
          )}
          <p className="text-ink2 mb-3">
            Confirm transition to{" "}
            <span className="font-semibold text-ink">
              {TRANSITION_LABELS[confirming] ?? confirming}
            </span>
            ? This action will be logged in the audit trail.
          </p>
          <div className="flex gap-2">
            <Button
              variant={DESTRUCTIVE_STATES.has(confirming) ? "danger" : "primary"}
              size="sm"
              onClick={handleConfirm}
            >
              Confirm
            </Button>
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
