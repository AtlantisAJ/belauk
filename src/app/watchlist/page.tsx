"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LotCard } from "@/components/lot-card";
import { getWatchlist } from "@/lib/storage";
import { lots } from "@/lib/lots";

export default function WatchlistPage() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setSlugs(getWatchlist());
    sync();
    window.addEventListener("belauk-storage", sync);
    return () => window.removeEventListener("belauk-storage", sync);
  }, []);

  const items = lots.filter((lot) => slugs.includes(lot.slug));

  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Личное</p>
        <h1 className="display mt-2 text-4xl text-[color:var(--brand)] md:text-5xl">Закладки</h1>
        <p className="mt-3 text-[color:var(--ink-soft)]">
          Список хранится в вашем браузере — быстро и без аккаунта.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="surface mt-10 rounded-[1.5rem] p-10 text-center">
          <p className="display text-2xl text-[color:var(--brand)]">Пока пусто</p>
          <p className="mt-2 text-[color:var(--muted)]">
            Добавляйте лоты кнопкой «В закладки» на карточке.
          </p>
          <Link
            href="/auctions"
            className="mt-6 inline-flex rounded-full bg-[color:var(--brand)] px-5 py-3 text-sm font-medium text-white"
          >
            Открыть аукционы
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((lot) => (
            <LotCard key={lot.id} lot={lot} />
          ))}
        </div>
      )}
    </div>
  );
}
