import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  className?: string;
}

export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {eyebrow && (
        <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-2xl font-semibold text-ink leading-tight">
        {title}
      </h2>
    </div>
  );
}
