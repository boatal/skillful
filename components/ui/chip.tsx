"use client";

import { cn } from "@/lib/utils";

interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ label, active = false, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center px-3 py-1.5 rounded-r24 border text-xs font-sans font-medium transition-all duration-150 cursor-pointer",
        active
          ? "bg-accent border-accent text-white"
          : "border-border text-ink3 hover:text-ink hover:bg-surface bg-card",
        className
      )}
    >
      {label}
    </button>
  );
}
