import {
  SEED_USERS,
  SEED_PROFILE_STATS,
  SEED_CHALLENGE_HISTORY,
} from "@/lib/seed-data";
import { MARKET_DISPLAY_NAMES } from "@/lib/constants";
import { ProfileHero } from "@/components/profile/profile-hero";
import { SkillBar } from "@/components/profile/skill-bar";
import { ChallengeHistoryItemCard } from "@/components/profile/challenge-history-item";
import type { User, ProfileStats, ChallengeHistoryItem } from "@/types/domain";
import {
  UserRole,
  AccountStatus,
  VerificationStatus,
  RiskStatus,
  TierLevel,
  MarketSymbol,
} from "@/types/enums";

// Jordan user shape
const jordanUser: User = {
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

// Full profile stats shape
const profileStats: ProfileStats = {
  ...SEED_PROFILE_STATS,
  tier: TierLevel.GOLD,
};

// Challenge history with resolved dates
const challengeHistory: ChallengeHistoryItem[] = SEED_CHALLENGE_HISTORY.map((item, i) => ({
  ...item,
  resolvedAt: new Date(Date.now() - (i + 1) * 2 * 60 * 60 * 1000),
}));

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Profile hero */}
      <ProfileHero user={jordanUser} stats={profileStats} />

      {/* Accuracy by market */}
      <div className="bg-card border border-border rounded-r12 p-5">
        <h2 className="font-sans text-sm font-semibold text-ink mb-4">
          Accuracy by market
        </h2>
        <div className="flex flex-col gap-4">
          {profileStats.accuracyByMarket.map((market) => (
            <SkillBar
              key={market.marketSymbol}
              label={
                MARKET_DISPLAY_NAMES[market.marketSymbol] ?? market.marketSymbol
              }
              value={market.winRate}
              variant={market.winRate >= 0.7 ? "gold" : "accent"}
            />
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs text-ink3">Overall challenges</span>
            <span className="font-mono text-xs font-medium text-ink">
              {profileStats.challengeCount} played
            </span>
          </div>
        </div>
      </div>

      {/* Challenge history */}
      <div className="bg-card border border-border rounded-r12 p-5">
        <h2 className="font-sans text-sm font-semibold text-ink mb-1">
          Challenge history
        </h2>
        <p className="font-sans text-xs text-ink3 mb-4">
          Your recent contest results
        </p>
        <div>
          {challengeHistory.map((item) => (
            <ChallengeHistoryItemCard key={item.contestId} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
