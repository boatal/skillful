import { cn } from "@/lib/utils";

interface PageHeaderProps {
  greeting?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  greeting,
  title,
  subtitle,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4 mb-6", className)}>
      <div className="flex flex-col gap-0.5">
        {greeting && (
          <span className="text-xs font-sans font-medium text-ink3 uppercase tracking-wide">
            {greeting}
          </span>
        )}
        <h1 className="font-serif text-3xl font-semibold text-ink leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm font-sans text-ink3 mt-0.5">{subtitle}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0 mt-1">{action}</div>}
    </div>
  );
}
