import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  valueClass?: string;
  className?: string;
}

export function StatCard({ label, value, valueClass, className }: StatCardProps) {
  return (
    <div className={cn("bg-surface rounded-r8 px-3 py-2.5 flex flex-col gap-0.5", className)}>
      <span className="text-[10px] uppercase tracking-wide text-ink3 font-sans font-medium">
        {label}
      </span>
      <span className={cn("font-mono text-sm font-medium text-ink", valueClass)}>
        {value}
      </span>
    </div>
  );
}
