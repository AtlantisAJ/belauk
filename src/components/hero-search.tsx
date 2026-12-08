"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="animate-rise-delay-2 flex w-full max-w-xl overflow-hidden rounded-full border border-white/20 bg-white/95 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
      onSubmit={(event) => {
        event.preventDefault();
        const query = q.trim();
        startTransition(() => {
          router.push(query ? `/auctions?q=${encodeURIComponent(query)}` : "/auctions");
        });
      }}
    >
      <input
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="Поиск по активным лотам"
        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted)]"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-[color:var(--brand)] transition hover:bg-[color:var(--accent-strong)] hover:text-white disabled:opacity-60"
      >
        Найти
      </button>
    </form>
  );
}
