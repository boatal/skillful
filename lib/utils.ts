import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// ── Class name utility ────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Currency formatting ───────────────────────────────────────
/** Format integer cents to display string: 250 → "$2.50" */
export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

/** Format cents as compact: 10000 → "$100" */
export function formatCurrencyCompact(cents: number): string {
  const dollars = cents / 100;
  if (dollars >= 1000) {
    return `$${(dollars / 1000).toFixed(1)}K`;
  }
  return formatCurrency(cents);
}

/** Parse display string to cents: "$2.50" → 250 */
export function parseToCents(value: string): number {
  const cleaned = value.replace(/[^0-9.]/g, "");
  return Math.round(parseFloat(cleaned) * 100);
}

// ── Time utilities ────────────────────────────────────────────
/** Format countdown seconds: 707 → "11:47" */
export function formatCountdown(totalSeconds: number): string {
  if (totalSeconds <= 0) return "0:00";
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/** Get seconds until a future date */
export function secondsUntil(date: Date): number {
  return Math.max(0, Math.floor((date.getTime() - Date.now()) / 1000));
}

/** Format relative time: "2 minutes ago", "in 14 minutes" */
export function formatRelativeTime(date: Date): string {
  const diffMs = date.getTime() - Date.now();
  const diffSecs = Math.abs(Math.floor(diffMs / 1000));
  const past = diffMs < 0;

  if (diffSecs < 60) return past ? "just now" : "in seconds";
  if (diffSecs < 3600) {
    const mins = Math.floor(diffSecs / 60);
    return past ? `${mins}m ago` : `in ${mins}m`;
  }
  if (diffSecs < 86400) {
    const hours = Math.floor(diffSecs / 3600);
    return past ? `${hours}h ago` : `in ${hours}h`;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

// ── Number utilities ──────────────────────────────────────────
/** Format a rate as percentage: 0.68 → "68%" */
export function formatPercent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

/** Format accuracy gap: 7950 cents → "$79.50" */
export function formatGap(cents: number): string {
  return `±${formatCurrency(cents)}`;
}

/** Format compact number: 24400 → "24,400" */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

// ── Avatar utilities ──────────────────────────────────────────
const AVATAR_COLORS = [
  "#5A67E8", "#0A8A5C", "#C43F3F", "#8B5CF6",
  "#E57C13", "#1847F5", "#2D8B6E", "#C9931A",
];

export function getAvatarColor(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ── Market display ─────────────────────────────────────────────
export function formatPrediction(cents: number, symbol: string): string {
  // Stock prices can be displayed without cents if round
  if (symbol === "AAPL" || symbol === "SPY") {
    return `$${(cents / 100).toFixed(2)}`;
  }
  // Crypto with more precision in display
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// ── Contest fill percentage ────────────────────────────────────
export function getFillPercent(current: number, capacity: number | null): number {
  if (!capacity) return 0;
  return Math.min(100, Math.round((current / capacity) * 100));
}

export function isHot(current: number, capacity: number | null): boolean {
  if (!capacity) return false;
  return getFillPercent(current, capacity) >= 70;
}
