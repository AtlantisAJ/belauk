"use client";

import { useEffect, useState } from "react";
import { isWatched, toggleWatch } from "@/lib/storage";

export function WatchButton({ slug }: { slug: string }) {
  const [watched, setWatched] = useState(false);

  useEffect(() => {
    setWatched(isWatched(slug));
  }, [slug]);

  return (
    <button
      type="button"
      onClick={() => {
        const next = toggleWatch(slug);
        setWatched(next.includes(slug));
      }}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
        watched
          ? "border-[color:var(--accent)] bg-[color:var(--accent)]/15 text-[color:var(--brand)]"
          : "border-[color:var(--line)] bg-white/80 text-[color:var(--ink-soft)] hover:border-[color:var(--brand)]"
      }`}
    >
      <span aria-hidden>{watched ? "★" : "☆"}</span>
      {watched ? "В закладках" : "В закладки"}
    </button>
  );
}
