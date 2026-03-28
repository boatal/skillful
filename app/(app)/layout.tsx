import { AppShell } from "@/components/layout/app-shell";
import { SEED_USERS } from "@/lib/seed-data";
import { UserRole, AccountStatus, VerificationStatus, RiskStatus } from "@/types/enums";
import type { User } from "@/types/domain";

// Mock Jordan user — will be replaced with real auth later
const JORDAN_USER: User = {
  id: "user_jordan",
  displayName: "Jordan M.",
  email: "jordan@example.com",
  handle: "jordanm",
  avatarInitials: "JM",
  avatarColor: "#1847F5",
  role: UserRole.USER,
  accountStatus: AccountStatus.ACTIVE,
  verificationStatus: VerificationStatus.VERIFIED,
  riskStatus: RiskStatus.LOW,
  jurisdiction: "US",
  createdAt: new Date("2025-01-01"),
  updatedAt: new Date(),
};

const JORDAN_BALANCE_CENTS = 12480; // $124.80

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell user={JORDAN_USER} balanceCents={JORDAN_BALANCE_CENTS}>
      {children}
    </AppShell>
  );
}
