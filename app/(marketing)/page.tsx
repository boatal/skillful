import Link from "next/link";
import { getOpenContests } from "@/lib/seed-data";
import { SEED_ACTIVITY_FEED } from "@/lib/seed-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { MARKET_DISPLAY_NAMES, ROUTES } from "@/lib/constants";

const MARKET_ICONS: Record<string, string> = {
  BTC_USD: "₿",
  ETH_USD: "Ξ",
  SOL_USD: "◎",
  AAPL: "AAPL",
  SPY: "SPY",
};

export default function LandingPage() {
  const contests = getOpenContests().slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-surface">
      {/* Top bar */}
      <header className="sticky top-0 z-100 h-13 bg-ink/95 backdrop-blur border-b border-white/10 flex items-center px-6">
        <span className="font-serif font-semibold text-lg text-white leading-none">
          Edge<span className="text-accent">IQ</span>
        </span>
        <nav className="flex items-center gap-4 ml-auto">
          <Link
            href={ROUTES.lobby}
            className="font-sans text-sm text-white/60 hover:text-white transition-colors"
          >
            Lobby
          </Link>
          <Link
            href={ROUTES.lobby}
            className="font-sans text-sm font-semibold bg-accent text-white px-4 py-1.5 rounded-r8 hover:bg-accent3 transition-colors"
          >
            Start competing
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* ─── Hero ─────────────────────────────────────────────── */}
        <section className="relative bg-ink overflow-hidden">
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-r24 bg-white/5 border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-up opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-up" />
              </span>
              <span className="font-sans text-xs text-white/60 tracking-wide">
                Skill-based competition · Real money
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-serif text-[42px] sm:text-[56px] font-light text-white leading-[1.1] mb-5 max-w-2xl">
              Your accuracy
              <br />
              is your <em className="text-accent not-italic">edge.</em>
            </h1>

            {/* Subheading */}
            <p className="font-sans text-base sm:text-lg text-white/55 max-w-md mb-10 leading-relaxed">
              Predict asset prices with precision. Compete with real money. The closest call wins.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                href={ROUTES.lobby}
                className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm bg-accent text-white rounded-r8 py-3 px-6 hover:bg-accent3 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                Start competing →
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm bg-white/10 text-white/80 border border-white/20 rounded-r8 py-3 px-6 hover:bg-white/15 transition-all duration-150"
              >
                See how it works
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-14">
              <div className="flex flex-col items-center">
                <span className="font-mono text-2xl font-semibold text-white">$182K</span>
                <span className="font-sans text-xs text-white/40 mt-0.5 uppercase tracking-wide">Paid out</span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="font-mono text-2xl font-semibold text-white">
                  {formatNumber(24400)}
                </span>
                <span className="font-sans text-xs text-white/40 mt-0.5 uppercase tracking-wide">Competitors</span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="font-mono text-2xl font-semibold text-white">4.2 min</span>
                <span className="font-sans text-xs text-white/40 mt-0.5 uppercase tracking-wide">Avg challenge</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── How it works ─────────────────────────────────────── */}
        <section id="how-it-works" className="bg-card border-y border-border py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="font-serif text-2xl font-semibold text-ink text-center mb-12">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  num: "01",
                  title: "Pick a challenge",
                  desc: "Browse open contests for Bitcoin, Ethereum, stocks, and more. Entry fees start at $1.",
                },
                {
                  num: "02",
                  title: "Submit your prediction",
                  desc: "Enter your predicted closing price for the asset. Lock it in before the contest closes.",
                },
                {
                  num: "03",
                  title: "Closest call wins",
                  desc: "When the market closes, whoever predicted the closest price wins the prize pool.",
                },
              ].map((step) => (
                <div key={step.num} className="flex flex-col gap-3">
                  <span className="font-mono text-2xl font-bold text-accent">{step.num}</span>
                  <h3 className="font-sans font-semibold text-base text-ink">{step.title}</h3>
                  <p className="font-sans text-sm text-ink3 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Open challenges preview ──────────────────────────── */}
        <section className="bg-surface py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl font-semibold text-ink">Open now</h2>
              <Link
                href={ROUTES.lobby}
                className="font-sans text-sm font-medium text-accent hover:text-accent3 transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contests.map((contest) => {
                const icon = MARKET_ICONS[contest.marketSymbol] ?? contest.marketSymbol.slice(0, 3);
                const marketName = MARKET_DISPLAY_NAMES[contest.marketSymbol] ?? contest.marketSymbol;
                const slotsDisplay = contest.capacity
                  ? `${contest.currentEntryCount}/${contest.capacity}`
                  : `${contest.currentEntryCount}`;

                return (
                  <div
                    key={contest.id}
                    className="bg-card border border-border rounded-r12 px-4 py-3 flex flex-col gap-3"
                  >
                    {/* Top row */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 shrink-0 bg-accent2 text-accent font-mono font-semibold text-xs rounded-r8 flex items-center justify-center">
                        {icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-sans font-semibold text-sm text-ink truncate">
                          {contest.title}
                        </div>
                        <div className="font-sans text-xs text-ink3">{marketName}</div>
                      </div>
                      <span className="bg-warn2 text-warn font-mono text-[11px] px-2 py-0.5 rounded-r4 font-medium shrink-0">
                        OPEN
                      </span>
                    </div>

                    {/* Bottom stats */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide">Pool</div>
                          <div className="font-mono text-xs font-medium text-up">
                            {formatCurrency(contest.prizePoolCents)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide">Fee</div>
                          <div className="font-mono text-xs font-medium text-ink">
                            {formatCurrency(contest.entryFeeCents)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide">Players</div>
                          <div className="font-mono text-xs font-medium text-ink">
                            {slotsDisplay}
                          </div>
                        </div>
                      </div>
                      <Link
                        href={ROUTES.challenge(contest.id)}
                        className="inline-flex items-center justify-center font-sans font-semibold text-xs bg-accent text-white rounded-r8 py-2 px-4 hover:bg-accent3 transition-colors"
                      >
                        Enter
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── Live activity feed ───────────────────────────────── */}
        <section className="bg-card border-y border-border py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="font-serif text-xl font-semibold text-ink mb-6">Live activity</h2>
            <div className="flex flex-col gap-3">
              {SEED_ACTIVITY_FEED.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-surface rounded-r12 px-4 py-3"
                >
                  {/* Avatar */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold text-white shrink-0"
                    style={{ backgroundColor: item.avatarColor }}
                  >
                    {item.avatarInitials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-sans text-sm font-semibold text-ink">
                      {item.name}
                    </span>{" "}
                    <span className="font-sans text-sm text-ink3">{item.description}</span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-up shrink-0">
                    +{formatCurrency(item.amountCents)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Bottom CTA ───────────────────────────────────────── */}
        <section className="bg-ink py-20">
          <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white mb-4 max-w-xl">
              Ready to prove your{" "}
              <em className="text-accent not-italic">edge?</em>
            </h2>
            <p className="font-sans text-sm text-white/50 mb-8 max-w-sm">
              Join thousands of traders competing on pure prediction accuracy.
            </p>
            <Link
              href={ROUTES.lobby}
              className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm bg-accent text-white rounded-r8 py-3 px-8 hover:bg-accent3 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
            >
              Start competing →
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-ink border-t border-white/10 px-6 py-6 text-center">
        <span className="font-sans text-xs text-white/30">
          © 2026 EdgeIQ · Skill-based prediction contests
        </span>
      </footer>
    </div>
  );
}
