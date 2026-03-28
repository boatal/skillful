# EdgeIQ — Design System Notes

The design system is implemented via Tailwind CSS v4 with custom theme tokens defined in `app/globals.css` using the `@theme` block. All tokens are available as Tailwind utility classes (e.g. `bg-ink`, `text-accent`, `rounded-r12`).

---

## Color Tokens

All colors are defined in `app/globals.css`. The semantic naming reflects function, not just hue.

### Ink (neutral text/dark)

| Token | Hex | Usage |
|-------|-----|-------|
| `ink` | `#0E0F11` | Primary text, dark backgrounds (hero, countdown blocks) |
| `ink2` | `#3A3D45` | Secondary text, table values, less prominent labels |
| `ink3` | `#7A7F8E` | Muted text, timestamps, helper text, labels |

### Surface (light backgrounds)

| Token | Hex | Usage |
|-------|-----|-------|
| `surface` | `#F5F6F8` | Page background, stat sub-blocks |
| `card` | `#FFFFFF` | Card backgrounds, table rows |
| `border` | `#E2E5EC` | Default card/input borders |
| `border2` | `#C8CDD9` | Stronger borders, secondary button outlines |

### Accent (primary action)

| Token | Hex | Usage |
|-------|-----|-------|
| `accent` | `#1847F5` | Primary buttons, links, active filter chips, rank highlights |
| `accent2` | `#E8EEFF` | Accent background tint (chips, entry fee badges, avatar backgrounds) |
| `accent3` | `#0030CC` | Hover state for accent elements |

### Up (positive / green)

| Token | Hex | Usage |
|-------|-----|-------|
| `up` | `#0DAB61` | Positive money amounts, win outcomes, prize pool values, OPEN status |
| `up2` | `#E6FAF2` | Green tint backgrounds (payout badges, win rows) |

### Warn (caution / orange)

| Token | Hex | Usage |
|-------|-----|-------|
| `warn` | `#F5820A` | Warning states, pending payouts, "OPEN" contest badge on landing page |
| `warn2` | `#FEF3E6` | Warning tint backgrounds |

### Danger (error / red)

| Token | Hex | Usage |
|-------|-----|-------|
| `danger` | `#E83030` | Error states, LIVE badge, voided/danger status |
| `danger2` | `#FEE8E8` | Danger tint backgrounds |

### Gold (achievement)

| Token | Hex | Usage |
|-------|-----|-------|
| `gold` | `#C9931A` | Tier badges, top-performer highlights, gold skill bars |
| `gold2` | `#FBF3E0` | Gold tint backgrounds |

---

## Typography

Three font families are loaded from Google Fonts in `app/globals.css`.

| Token | Family | Weights | Usage |
|-------|--------|---------|-------|
| `font-serif` | Fraunces | 300, 600 | Page titles (`h1`), hero headings, contest names — emotional, editorial feel |
| `font-sans` | DM Sans | 300, 400, 500, 600 | Body text, labels, UI copy, nav items — clean and readable |
| `font-mono` | DM Mono | 400, 500 | All monetary amounts, countdown timers, rank numbers, market prices, IDs — ensures tabular alignment |

### Typography Patterns

- **Page heading:** `font-serif text-3xl font-semibold text-ink` — used on lobby, wallet, profile pages
- **Admin heading:** `font-serif text-2xl font-semibold text-ink`
- **Section label:** `font-sans text-sm font-semibold text-ink uppercase tracking-wide`
- **Helper/muted label:** `text-[10px] font-sans text-ink3 uppercase tracking-wide font-medium` — used above stat values
- **Money display:** `font-mono text-sm font-semibold` with `text-up` for positive, `text-danger` for negative
- **Large money display:** `font-mono text-4xl font-semibold` — payout hero on results page

---

## Border Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-r4` | 4px | Small badges, status pills, tight chips |
| `rounded-r8` | 8px | Buttons, input fields, small cards, market icon blocks |
| `rounded-r12` | 12px | Standard cards, section panels, list rows |
| `rounded-r16` | 16px | Large cards (challenge cards, countdown block, result hero) |
| `rounded-r24` | 24px | Pills, large chips (e.g. landing page announcement tag) |

---

## Component Inventory

### Primitive UI Components (`components/ui/`)

| Component | File | Description |
|-----------|------|-------------|
| `Button` | `button.tsx` | Primary / secondary / ghost variants |
| `Badge` | `badge.tsx` | Small label with color variants |
| `Avatar` | `avatar.tsx` | Circular avatar with initials and background color |
| `StatCard` | `stat-card.tsx` | Labeled metric card with optional trend indicator |
| `SectionHeader` | `section-header.tsx` | Section heading with optional action link |
| `Chip` | `chip.tsx` | Filter/toggle chip; active and inactive states |
| `Countdown` | `countdown.tsx` | Live countdown timer that updates each second |
| `EmptyState` | `empty-state.tsx` | Empty list placeholder with message |
| `StatusPill` | `status-pill.tsx` | Contest/entry status badge with semantic coloring |
| `MoneyDisplay` | `money-display.tsx` | Formatted currency display with sign and color |

### Layout Components (`components/layout/`)

| Component | File | Description |
|-----------|------|-------------|
| `AppShell` | `app-shell.tsx` | Authenticated app wrapper with max-width container |
| `TopNav` | `top-nav.tsx` | App navigation bar with logo and nav links |
| `PageHeader` | `page-header.tsx` | Standard page title + subtitle block |
| `AdminShell` | `admin-shell.tsx` | Admin area wrapper with sidebar navigation |

### Challenge Components (`components/challenge/`)

| Component | File | Description |
|-----------|------|-------------|
| `ChallengeCard` | `challenge-card.tsx` | Lobby card with market icon, prize pool, entry fee, countdown, fill bar |
| `MiniChallengeCard` | `mini-challenge-card.tsx` | Compact version for landing page previews |
| `ChallengeDetailCard` | `challenge-detail-card.tsx` | Full challenge detail with live price and change percentage |
| `EntryForm` | `entry-form.tsx` | Price prediction input with wallet balance check and submit |
| `FeeSummary` | `fee-summary.tsx` | Breakdown of entry fee, platform fee, and prize pool contribution |

### Leaderboard Components (`components/leaderboard/`)

| Component | File | Description |
|-----------|------|-------------|
| `LeaderboardList` | `leaderboard-list.tsx` | Full leaderboard with sorted rows |
| `LeaderboardRow` | `leaderboard-row.tsx` | Single rank row — rank badge, avatar, handle, prediction, gap, payout |
| `MyPositionBanner` | `my-position-banner.tsx` | Fixed banner showing the current user's rank when scrolled past their row |

### Wallet Components (`components/wallet/`)

| Component | File | Description |
|-----------|------|-------------|
| `BalanceCard` | `balance-card.tsx` | Large available balance display with deposit/withdraw actions |
| `WalletStats` | `wallet-stats.tsx` | Total won, total entered, net P&L stat grid |
| `TransactionList` | `transaction-list.tsx` | Scrollable transaction history with category icons and amounts |

### Profile Components (`components/profile/`)

| Component | File | Description |
|-----------|------|-------------|
| `ProfileHero` | `profile-hero.tsx` | Avatar, display name, handle, tier badge, win rate, net earnings |
| `SkillBar` | `skill-bar.tsx` | Labeled horizontal progress bar for per-market accuracy |
| `ChallengeHistoryItem` | `challenge-history-item.tsx` | Single challenge history row with rank, gap, payout, outcome |

### Admin Components (`components/admin/`)

| Component | File | Description |
|-----------|------|-------------|
| `AdminTable` | `admin-table.tsx` | Generic typed data table with column definitions |
| `AdminMetricCard` | `admin-metric-card.tsx` | Platform metric card with label, value, trend indicator |
| `ContestStatusControl` | `contest-status-control.tsx` | Status transition buttons for admin contest management |
| `UserStatusControl` | `user-status-control.tsx` | User account status action buttons |
| `PayoutReviewRow` | `payout-review-row.tsx` | Payout queue row with Approve / Hold actions |

---

## Key Visual Patterns

### Cards
Cards use `bg-card border border-border rounded-r12 p-5` as the base. Large hero blocks (contest countdown, result hero) use `bg-ink rounded-r16` for the dark inverted style.

### Status Coloring
All status-aware elements (status pills, transaction category badges, entry status chips) follow the semantic color system:
- Active / positive / completed → `up` green
- Warning / pending → `warn` orange
- Error / danger / voided → `danger` red
- Neutral / informational → `accent` blue
- Muted / inactive → `ink3` gray on `surface` background

### Leaderboard Rows
Rank 1 row uses a gold tint (`bg-gold2 border-gold/20`). The current user's row uses an accent tint (`bg-accent2 border-accent/20`). All others use `bg-card border-border`. Payout amounts appear in `text-up`, gaps in `text-ink2`.

### Money Amounts
Always `font-mono`. Credits display with `+` prefix in `text-up`. Debits display with sign in `text-danger`. Large hero payouts use `font-mono text-4xl font-semibold text-up`.

### Dark Hero Blocks
Dark sections (`bg-ink`) are used for high-impact moments: the countdown timer during live view, the results rank/payout hero, and the landing page hero and CTA. Text in these sections uses `text-white`, `text-white/60`, and `text-white/40` for hierarchy.

---

## What to Preserve When Adding New Screens

1. **Use the token system.** Never hardcode hex colors. Use `text-ink`, `bg-surface`, `border-border`, etc.
2. **Use `font-mono` for all numbers.** This prevents layout shifts and maintains tabular alignment.
3. **Use `formatCurrency()` for all money.** Never divide cents by 100 in JSX.
4. **Follow the card pattern.** New panels use `bg-card border border-border rounded-r12`.
5. **Use `ROUTES` constants.** Never hardcode paths in `<Link href>`.
6. **Match section label style.** Labels above stat values use the `text-[10px] uppercase tracking-wide text-ink3` pattern.
7. **Use semantic colors.** Positive outcomes → `up`, warnings → `warn`, errors → `danger`, primary action → `accent`.
