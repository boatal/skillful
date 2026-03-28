"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { formatCurrency, parseToCents } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FeeSummary } from "./fee-summary";

interface EntryFormProps {
  entryFeeCents: number;
  processingFeeCents?: number;
  walletBalanceCents: number;
  onSubmit: (predictionCents: number) => void;
  className?: string;
}

export function EntryForm({
  entryFeeCents,
  processingFeeCents = 0,
  walletBalanceCents,
  onSubmit,
  className,
}: EntryFormProps) {
  const [predictionValue, setPredictionValue] = useState("");

  const totalFeeCents = entryFeeCents + processingFeeCents;
  const balanceAfterCents = walletBalanceCents - totalFeeCents;
  const predictionCents = predictionValue ? parseToCents(predictionValue) : 0;
  const isValid = predictionCents > 0 && walletBalanceCents >= totalFeeCents;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isValid) {
      onSubmit(predictionCents);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-4", className)}>
      {/* Prediction input */}
      <div>
        <div className="text-[10px] font-sans text-ink3 uppercase tracking-wide mb-2">
          Your Price Prediction
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xl text-ink3 pointer-events-none">
            $
          </span>
          <input
            type="number"
            step="0.01"
            min="0"
            value={predictionValue}
            onChange={(e) => setPredictionValue(e.target.value)}
            placeholder="0.00"
            className={cn(
              "w-full bg-surface border border-border rounded-r12 pl-8 pr-4 py-4",
              "font-mono text-2xl font-semibold text-ink text-center",
              "placeholder:text-ink3/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
              "transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            )}
          />
        </div>
      </div>

      {/* Fee summary */}
      <FeeSummary
        entryFeeCents={entryFeeCents}
        processingFeeCents={processingFeeCents}
      />

      {/* Wallet balance after entry */}
      <div
        className={cn(
          "flex items-center justify-between px-4 py-3 rounded-r8 border",
          balanceAfterCents >= 0
            ? "bg-up2 border-up/20"
            : "bg-danger2 border-danger/20"
        )}
      >
        <span className="font-sans text-sm text-ink3">Wallet balance after entry</span>
        <span
          className={cn(
            "font-mono text-sm font-semibold tabular-nums",
            balanceAfterCents >= 0 ? "text-up" : "text-danger"
          )}
        >
          {formatCurrency(balanceAfterCents)}
        </span>
      </div>

      {/* Confirm button */}
      <button
        type="submit"
        disabled={!isValid}
        className={cn(
          "w-full py-4 rounded-r12 font-sans font-semibold text-sm text-white transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
          isValid
            ? "bg-accent hover:bg-accent3 hover:-translate-y-px active:translate-y-0 cursor-pointer"
            : "bg-ink3/40 cursor-not-allowed opacity-60"
        )}
      >
        Confirm Entry — {formatCurrency(totalFeeCents)}
      </button>

      {/* Trust row */}
      <p className="text-center text-xs font-sans text-ink3">
        🔒 Secured · Instant payout · Withdraw anytime
      </p>
    </form>
  );
}
