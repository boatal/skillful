import { cn } from "@/lib/utils";
import { ContestStatus } from "@/types/enums";

interface StatusPillProps {
  status: ContestStatus;
  className?: string;
}

const statusConfig: Record<
  ContestStatus,
  { label: string; classes: string }
> = {
  [ContestStatus.OPEN]: {
    label: "Open",
    classes: "bg-up2 text-up border border-up/20",
  },
  [ContestStatus.LOCKED]: {
    label: "Locked",
    classes: "bg-warn2 text-warn border border-warn/20",
  },
  [ContestStatus.RESOLVED]: {
    label: "Resolved",
    classes: "bg-surface text-ink3 border border-border",
  },
  [ContestStatus.VOIDED]: {
    label: "Voided",
    classes: "bg-danger2 text-danger border border-danger/20",
  },
  [ContestStatus.DRAFT]: {
    label: "Draft",
    classes: "bg-accent2 text-accent border border-accent/20",
  },
  [ContestStatus.SCHEDULED]: {
    label: "Scheduled",
    classes: "bg-accent2 text-accent border border-accent/20",
  },
  [ContestStatus.RESOLVING]: {
    label: "Resolving",
    classes: "bg-warn2 text-warn border border-warn/20",
  },
  [ContestStatus.CANCELED]: {
    label: "Canceled",
    classes: "bg-surface text-ink3 border border-border",
  },
};

export function StatusPill({ status, className }: StatusPillProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-r4 text-xs font-sans font-semibold",
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}
