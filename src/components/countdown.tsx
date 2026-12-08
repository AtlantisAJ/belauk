"use client";

import { useEffect, useState } from "react";

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

function calc(target: string): Parts {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    ended: total <= 0,
  };
}

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-[4.2rem] rounded-2xl border border-[color:var(--line)] bg-white/80 px-3 py-2 text-center">
      <div
        key={value}
        className="countdown-cell display text-2xl tabular-nums text-[color:var(--brand)]"
      >
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-[color:var(--muted)]">
        {label}
      </div>
    </div>
  );
}

export function Countdown({ endsAt, compact = false }: { endsAt: string; compact?: boolean }) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(calc(endsAt));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  if (!parts) {
    return (
      <span className="inline-flex h-8 items-center text-sm text-[color:var(--muted)]">
        …
      </span>
    );
  }

  if (parts.ended) {
    return (
      <span className="inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-sm text-[color:var(--muted)]">
        Торги завершены
      </span>
    );
  }

  if (compact) {
    return (
      <span className="tabular-nums text-sm font-medium text-[color:var(--ink-soft)]">
        {parts.days > 0 ? `${parts.days}д ` : ""}
        {String(parts.hours).padStart(2, "0")}:{String(parts.minutes).padStart(2, "0")}:
        {String(parts.seconds).padStart(2, "0")}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Cell value={parts.days} label="дн" />
      <Cell value={parts.hours} label="час" />
      <Cell value={parts.minutes} label="мин" />
      <Cell value={parts.seconds} label="сек" />
    </div>
  );
}
