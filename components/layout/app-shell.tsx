import { TopNav } from "./top-nav";
import type { User } from "@/types/domain";

interface AppShellProps {
  user?: Partial<User>;
  balanceCents?: number;
  children: React.ReactNode;
}

export function AppShell({ user, balanceCents, children }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopNav user={user} balanceCents={balanceCents} />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
