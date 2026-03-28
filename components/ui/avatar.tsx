import { cn } from "@/lib/utils";

type AvatarSize = "sm" | "md" | "lg";

interface AvatarProps {
  initials: string;
  color: string;
  size?: AvatarSize;
  className?: string;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string }> = {
  sm: { container: "w-7 h-7", text: "text-[10px]" },
  md: { container: "w-8 h-8", text: "text-xs" },
  lg: { container: "w-[52px] h-[52px]", text: "text-base" },
};

export function Avatar({ initials, color, size = "md", className }: AvatarProps) {
  const { container, text } = sizeStyles[size];
  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center flex-shrink-0 font-mono font-medium text-white uppercase",
        container,
        text,
        className
      )}
      style={{ backgroundColor: color }}
      aria-label={initials}
    >
      {initials.slice(0, 2)}
    </div>
  );
}
