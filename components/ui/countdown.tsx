"use client";

import { useEffect, useState } from "react";
import { formatCountdown, secondsUntil } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CountdownProps {
  targetDate: Date;
  className?: string;
  warnThresholdSeconds?: number;
}

export function Countdown({
  targetDate,
  className,
  warnThresholdSeconds = 1800,
}: CountdownProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(
    secondsUntil(targetDate)
  );

  useEffect(() => {
    const tick = () => setSecondsLeft(secondsUntil(targetDate));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (secondsLeft <= 0) {
    return (
      <span className={cn("font-mono text-ink3", className)}>CLOSED</span>
    );
  }

  const isWarning = secondsLeft < warnThresholdSeconds;

  return (
    <span
      className={cn(
        "font-mono text-sm font-medium tabular-nums",
        isWarning ? "text-warn" : "text-ink3",
        className
      )}
    >
      {formatCountdown(secondsLeft)}
    </span>
  );
}
