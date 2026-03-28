"use client";

import { useState } from "react";
import { PayoutReviewRow } from "@/components/admin/payout-review-row";
import { PayoutStatus } from "@/types/enums";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Seed data ──────────────────────────────────────────────────

interface SeedPayout {
  id: string;
  user: {
    displayName: string;
    handle: string;
    avatarInitials: string;
    avatarColor: string;
  };
  contestTitle: string;
  rank: number;
  amountCents: number;
  status: PayoutStatus;
  heldReason?: string;
}

const INITIAL_PAYOUTS: SeedPayout[] = [
  // Pending / Calculated — needs review
  {
    id: "pay-040",
    user: { displayName: "Jordan M.", handle: "jordanm", avatarInitials: "JM", avatarColor: "#5A67E8" },
    contestTitle: "ETH Weekly Prediction",
    rank: 1,
    amountCents: 5940,
    status: PayoutStatus.CALCULATED,
  },
  {
    id: "pay-041",
    user: { displayName: "Alex B.", handle: "alexb", avatarInitials: "AB", avatarColor: "#1847F5" },
    contestTitle: "ETH Weekly Prediction",
    rank: 2,
    amountCents: 2970,
    status: PayoutStatus.CALCULATED,
  },
  {
    id: "pay-042",
    user: { displayName: "Quinn S.", handle: "quinns", avatarInitials: "QS", avatarColor: "#8B5CF6" },
    contestTitle: "ETH Weekly Prediction",
    rank: 3,
    amountCents: 990,
    status: PayoutStatus.CALCULATED,
  },

  // Already approved
  {
    id: "pay-031",
    user: { displayName: "Jordan M.", handle: "jordanm", avatarInitials: "JM", avatarColor: "#5A67E8" },
    contestTitle: "SPY Monthly Close",
    rank: 1,
    amountCents: 5040,
    status: PayoutStatus.APPROVED,
  },
  {
    id: "pay-032",
    user: { displayName: "Morgan H.", handle: "morganh", avatarInitials: "MH", avatarColor: "#C43F3F" },
    contestTitle: "SPY Monthly Close",
    rank: 2,
    amountCents: 2520,
    status: PayoutStatus.APPROVED,
  },

  // Held
  {
    id: "pay-029",
    user: { displayName: "Casey F.", handle: "caseyf", avatarInitials: "CF", avatarColor: "#0A8A5C" },
    contestTitle: "SOL Weekend Sprint",
    rank: 1,
    amountCents: 2400,
    status: PayoutStatus.HELD,
    heldReason: "Account under review — risk flag triggered",
  },
];

// ── Helpers ────────────────────────────────────────────────────

function SectionHeader({ children, total }: { children: React.ReactNode; total?: string }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <h2 className="text-sm font-semibold text-ink uppercase tracking-wide">{children}</h2>
      {total && (
        <span className="font-mono text-sm font-semibold text-ink3">{total}</span>
      )}
    </div>
  );
}

// ── Component ──────────────────────────────────────────────────

export default function AdminPayoutsPage() {
  const [payouts, setPayouts] = useState<SeedPayout[]>(INITIAL_PAYOUTS);

  function handleApprove(payoutId: string) {
    setPayouts((prev) =>
      prev.map((p) =>
        p.id === payoutId ? { ...p, status: PayoutStatus.APPROVED } : p
      )
    );
  }

  function handleHold(payoutId: string) {
    setPayouts((prev) =>
      prev.map((p) =>
        p.id === payoutId
          ? { ...p, status: PayoutStatus.HELD, heldReason: "Manually held by operator" }
          : p
      )
    );
  }

  const pending = payouts.filter((p) => p.status === PayoutStatus.CALCULATED);
  const approved = payouts.filter((p) => p.status === PayoutStatus.APPROVED);
  const held = payouts.filter((p) => p.status === PayoutStatus.HELD);

  const pendingTotal = pending.reduce((acc, p) => acc + p.amountCents, 0);
  const approvedTotal = approved.reduce((acc, p) => acc + p.amountCents, 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink">Pending Payouts</h1>
          <p className="text-sm text-ink3 mt-1">
            Review calculated payouts before disbursement
          </p>
        </div>
        {pending.length > 0 && (
          <div className="text-right">
            <p className="text-[11px] text-ink3 uppercase tracking-wide font-semibold">
              Total Pending
            </p>
            <p className="font-mono text-2xl font-semibold text-warn">
              {formatCurrency(pendingTotal)}
            </p>
          </div>
        )}
      </div>

      {/* Pending queue */}
      <section>
        <SectionHeader total={pending.length > 0 ? `${formatCurrency(pendingTotal)} across ${pending.length} payout${pending.length !== 1 ? "s" : ""}` : undefined}>
          Awaiting Review
        </SectionHeader>
        {pending.length === 0 ? (
          <div className="bg-card border border-border rounded-r12 px-4 py-8 text-center">
            <p className="text-sm text-ink3">No payouts awaiting review.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {pending.map((p) => (
              <PayoutReviewRow
                key={p.id}
                payoutId={p.id}
                user={p.user}
                contestTitle={p.contestTitle}
                rank={p.rank}
                amountCents={p.amountCents}
                status={p.status}
                onApprove={handleApprove}
                onHold={handleHold}
              />
            ))}
          </div>
        )}
      </section>

      {/* Approved payouts */}
      <section>
        <SectionHeader total={approved.length > 0 ? formatCurrency(approvedTotal) : undefined}>
          Approved Payouts
        </SectionHeader>
        {approved.length === 0 ? (
          <div className="bg-card border border-border rounded-r12 px-4 py-8 text-center">
            <p className="text-sm text-ink3">No approved payouts.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {approved.map((p) => (
              <PayoutReviewRow
                key={p.id}
                payoutId={p.id}
                user={p.user}
                contestTitle={p.contestTitle}
                rank={p.rank}
                amountCents={p.amountCents}
                status={p.status}
              />
            ))}
          </div>
        )}
      </section>

      {/* Held payouts */}
      <section>
        <SectionHeader>Held Payouts</SectionHeader>
        {held.length === 0 ? (
          <div className="bg-card border border-border rounded-r12 px-4 py-8 text-center">
            <p className="text-sm text-ink3">No held payouts.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {held.map((p) => (
              <div key={p.id} className="flex flex-col gap-1">
                <PayoutReviewRow
                  payoutId={p.id}
                  user={p.user}
                  contestTitle={p.contestTitle}
                  rank={p.rank}
                  amountCents={p.amountCents}
                  status={p.status}
                />
                {p.heldReason && (
                  <div className="ml-2 px-3 py-1.5 bg-danger2 border border-danger/20 rounded-r8">
                    <p className="text-xs text-danger">
                      <span className="font-semibold">Hold reason:</span> {p.heldReason}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
