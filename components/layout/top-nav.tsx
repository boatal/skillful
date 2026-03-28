"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { formatCurrencyCompact } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import type { User } from "@/types/domain";
import { APP_NAV_ITEMS } from "@/lib/constants";

interface TopNavProps {
  user?: Partial<User>;
  balanceCents?: number;
}

export function TopNav({ user, balanceCents = 0 }: TopNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[100] h-[52px] bg-card border-b border-border flex items-center px-4 gap-6">
      {/* Logo */}
      <Link
        href="/"
        className="flex-shrink-0 font-serif font-semibold text-lg text-ink leading-none"
      >
        Edge<span className="text-accent">IQ</span>
      </Link>

      {/* Nav tabs */}
      <nav className="flex items-center gap-1 flex-1">
        {APP_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-1.5 rounded-r8 text-sm font-sans font-medium transition-colors duration-150",
                isActive
                  ? "bg-accent2 text-accent"
                  : "text-ink3 hover:text-ink hover:bg-surface"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Wallet chip */}
        <div className="flex items-center gap-1.5 bg-surface border border-border rounded-r24 px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-up" />
          </span>
          <span className="font-mono text-xs font-medium text-ink tabular-nums">
            {formatCurrencyCompact(balanceCents)}
          </span>
        </div>

        {/* Avatar */}
        {user && (
          <Link href="/profile">
            <Avatar
              initials={user.avatarInitials ?? user.displayName?.slice(0, 2) ?? "??"}
              color={user.avatarColor ?? "#1847F5"}
              size="sm"
            />
          </Link>
        )}
      </div>
    </header>
  );
}
