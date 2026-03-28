import { cn } from "@/lib/utils";

type BadgeVariant =
  | "live"
  | "hot"
  | "timer"
  | "tier"
  | "status-open"
  | "status-locked"
  | "status-resolved"
  | "status-voided";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant, children, className }: BadgeProps) {
  const base =
    "inline-flex items-center gap-1 font-sans text-xs font-semibold px-2 py-0.5 rounded-r4";

  const variants: Record<BadgeVariant, string> = {
    live: "bg-danger2 border border-danger/20 text-danger",
    hot: "bg-warn text-white uppercase tracking-wide",
    timer: "bg-warn2 text-warn font-mono",
    tier: "bg-gold2 border border-gold/40 text-gold",
    "status-open": "bg-up2 text-up",
    "status-locked": "bg-warn2 text-warn",
    "status-resolved": "bg-surface text-ink3",
    "status-voided": "bg-danger2 text-danger",
  };

  return (
    <span className={cn(base, variants[variant], className)}>
      {variant === "live" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-danger" />
        </span>
      )}
      {variant === "tier" && <span>⬡</span>}
      {children}
    </span>
  );
}
