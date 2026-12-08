import { Suspense } from "react";
import { CatalogFilters } from "@/components/catalog-filters";
import { LotCard } from "@/components/lot-card";
import { filterLots, getLocations } from "@/lib/lots";

export const metadata = {
  title: "Аукционы",
};

type Search = {
  q?: string;
  category?: string;
  location?: string;
  damaged?: string;
  sort?: string;
};

function CatalogFallback() {
  return (
    <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="surface h-72 animate-pulse rounded-[1.35rem]" />
      ))}
    </div>
  );
}

async function CatalogResults({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const items = filterLots(params);

  return (
    <>
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-[color:var(--muted)]">Найдено: {items.length}</p>
      </div>

      {items.length === 0 ? (
        <div className="surface mt-6 rounded-[1.35rem] p-10 text-center">
          <p className="display text-2xl text-[color:var(--brand)]">Ничего не нашлось</p>
          <p className="mt-2 text-[color:var(--muted)]">Сбросьте фильтры или измените запрос.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((lot) => (
            <LotCard key={lot.id} lot={lot} />
          ))}
        </div>
      )}
    </>
  );
}

export default function AuctionsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const locations = getLocations();

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Каталог</p>
        <h1 className="display mt-2 text-4xl text-[color:var(--brand)] md:text-5xl">Аукционы</h1>
        <p className="mt-3 text-[color:var(--ink-soft)]">
          Все активные лоты в одной ленте. Фильтры применяются сразу — без перезагрузки эпохи
          PHPSESSID.
        </p>
      </div>

      <Suspense fallback={<div className="surface h-28 rounded-[1.35rem]" />}>
        <CatalogFilters locations={locations} />
      </Suspense>

      <Suspense fallback={<CatalogFallback />}>
        <CatalogResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
