import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-6 gap-3",
        className
      )}
    >
      {icon && (
        <div className="text-4xl text-ink3 mb-1">{icon}</div>
      )}
      <h3 className="font-sans font-semibold text-base text-ink">{title}</h3>
      {description && (
        <p className="font-sans text-sm text-ink3 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
