"use client";

import { useState } from "react";
import { AccountStatus } from "@/types/enums";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UserStatusControlProps {
  userId: string;
  currentStatus: AccountStatus;
  onStatusChange?: (userId: string, newStatus: AccountStatus) => void;
}

const STATUS_LABELS: Record<AccountStatus, string> = {
  [AccountStatus.ACTIVE]: "Active",
  [AccountStatus.SUSPENDED]: "Suspended",
  [AccountStatus.BANNED]: "Banned",
  [AccountStatus.PENDING_VERIFICATION]: "Pending Verification",
};

const STATUS_STYLES: Record<AccountStatus, string> = {
  [AccountStatus.ACTIVE]: "bg-up2 text-up border border-up/20",
  [AccountStatus.SUSPENDED]: "bg-warn2 text-warn border border-warn/20",
  [AccountStatus.BANNED]: "bg-danger2 text-danger border border-danger/20",
  [AccountStatus.PENDING_VERIFICATION]: "bg-accent2 text-accent border border-accent/20",
};

export function UserStatusControl({
  userId,
  currentStatus,
  onStatusChange,
}: UserStatusControlProps) {
  const [confirming, setConfirming] = useState<AccountStatus | null>(null);

  const actions: { label: string; target: AccountStatus; variant: "ghost" | "danger" | "primary" }[] = [];

  if (currentStatus !== AccountStatus.ACTIVE) {
    actions.push({ label: "Activate", target: AccountStatus.ACTIVE, variant: "primary" });
  }
  if (currentStatus !== AccountStatus.SUSPENDED) {
    actions.push({ label: "Suspend", target: AccountStatus.SUSPENDED, variant: "ghost" });
  }
  if (currentStatus !== AccountStatus.BANNED) {
    actions.push({ label: "Ban", target: AccountStatus.BANNED, variant: "danger" });
  }

  function handleConfirm() {
    if (!confirming) return;
    onStatusChange?.(userId, confirming);
    setConfirming(null);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-[11px] text-ink3 uppercase tracking-wide font-semibold">
          Account Status
        </span>
        <span
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-sans font-semibold",
            STATUS_STYLES[currentStatus]
          )}
        >
          {STATUS_LABELS[currentStatus]}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <Button
            key={action.target}
            variant={action.variant}
            size="sm"
            onClick={() => setConfirming(action.target)}
          >
            {action.label}
          </Button>
        ))}
      </div>

      {confirming && (
        <div
          className={cn(
            "mt-1 p-3 rounded-r8 border text-sm",
            confirming === AccountStatus.BANNED
              ? "bg-danger2 border-danger/20"
              : "bg-surface border-border"
          )}
        >
          {confirming === AccountStatus.BANNED && (
            <p className="text-danger text-xs font-semibold mb-1 uppercase tracking-wide">
              Warning — Destructive Action
            </p>
          )}
          <p className="text-ink2 mb-3">
            Set account status to{" "}
            <span className="font-semibold text-ink">{STATUS_LABELS[confirming]}</span>?
            This action will be recorded in the audit log.
          </p>
          <div className="flex gap-2">
            <Button
              variant={confirming === AccountStatus.BANNED ? "danger" : "primary"}
              size="sm"
              onClick={handleConfirm}
            >
              Confirm
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(null)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
