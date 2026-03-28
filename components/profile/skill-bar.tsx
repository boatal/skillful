import { cn } from "@/lib/utils";
import { formatPercent } from "@/lib/utils";

type SkillBarVariant = "accent" | "gold";

interface SkillBarProps {
  label: string;
  value: number; // 0–1
  variant?: SkillBarVariant;
  className?: string;
}

const variantClasses: Record<SkillBarVariant, string> = {
  accent: "bg-accent",
  gold: "bg-gold",
};

export function SkillBar({
  label,
  value,
  variant = "accent",
  className,
}: SkillBarProps) {
  const pct = Math.min(100, Math.max(0, value * 100));

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between">
        <span className="font-sans text-xs font-medium text-ink2">{label}</span>
        <span className="font-mono text-xs font-medium text-ink3">
          {formatPercent(value)}
        </span>
      </div>
      <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500", variantClasses[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
