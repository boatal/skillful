// ── App-wide constants ────────────────────────────────────────

export const APP_NAME = "EdgeIQ";
export const APP_TAGLINE = "Your accuracy is your edge.";

// Platform fee percentage (taken from prize pool)
export const DEFAULT_PLATFORM_FEE_PCT = 0.1; // 10%

// Entry fee options (in cents)
export const ENTRY_FEE_OPTIONS = [100, 200, 500] as const; // $1, $2, $5

// Contest capacity defaults
export const DEFAULT_CONTEST_CAPACITY = 100;

// Scoring formula versions
export const SCORING_FORMULA_V1 = "v1_absolute_diff";

// Payout structure for MVP (top 3 split of distributable pool)
export const PAYOUT_STRUCTURE_V1 = {
  version: "v1_top3",
  splits: [0.6, 0.3, 0.1], // 60% / 30% / 10%
};

// Tier thresholds (net earnings in cents)
export const TIER_THRESHOLDS = {
  BRONZE: 0,
  SILVER: 5000,   // $50
  GOLD: 25000,    // $250
  PLATINUM: 100000, // $1000
};

// Market symbols display names
export const MARKET_DISPLAY_NAMES: Record<string, string> = {
  BTC_USD: "Bitcoin",
  ETH_USD: "Ethereum",
  AAPL: "Apple Inc.",
  SOL_USD: "Solana",
  SPY: "S&P 500 ETF",
};

// Route paths
export const ROUTES = {
  landing: "/",
  lobby: "/lobby",
  challenge: (id: string) => `/challenges/${id}`,
  challengeLive: (id: string) => `/challenges/${id}/live`,
  challengeResults: (id: string) => `/challenges/${id}/results`,
  wallet: "/wallet",
  profile: "/profile",
  admin: {
    root: "/admin",
    users: "/admin/users",
    contests: "/admin/contests",
    transactions: "/admin/transactions",
    auditLog: "/admin/audit-log",
    payouts: "/admin/payouts",
  },
} as const;

// Navigation items
export const APP_NAV_ITEMS = [
  { label: "Lobby", href: ROUTES.lobby },
  { label: "Wallet", href: ROUTES.wallet },
  { label: "Profile", href: ROUTES.profile },
] as const;

export const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", href: ROUTES.admin.root },
  { label: "Users", href: ROUTES.admin.users },
  { label: "Contests", href: ROUTES.admin.contests },
  { label: "Transactions", href: ROUTES.admin.transactions },
  { label: "Payouts", href: ROUTES.admin.payouts },
  { label: "Audit Log", href: ROUTES.admin.auditLog },
] as const;
