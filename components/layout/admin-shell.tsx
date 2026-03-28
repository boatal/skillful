"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ADMIN_NAV_ITEMS, APP_NAME } from "@/lib/constants";

interface AdminShellProps {
  children: React.ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Admin top nav */}
      <header className="sticky top-0 z-[100] h-[52px] bg-ink border-b border-white/10 flex items-center px-4 gap-6">
        <Link
          href="/admin"
          className="flex-shrink-0 font-serif font-semibold text-base text-white leading-none"
        >
          {APP_NAME}{" "}
          <span className="font-sans text-xs font-normal text-white/50 ml-1 uppercase tracking-widest">
            Admin
          </span>
        </Link>

        <nav className="flex items-center gap-1 flex-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-1.5 rounded-r8 text-sm font-sans font-medium transition-colors duration-150",
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/50 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-shrink-0">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
            Operator
          </span>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
