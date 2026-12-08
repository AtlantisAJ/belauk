import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BidPanel } from "@/components/bid-panel";
import { LotCard } from "@/components/lot-card";
import { LotGallery } from "@/components/lot-gallery";
import { WatchButton } from "@/components/watch-button";
import { formatKm, formatNumber } from "@/lib/format";
import {
  categoryLabels,
  getLotBySlug,
  getRelatedLots,
  lots,
} from "@/lib/lots";

export function generateStaticParams() {
  return lots.map((lot) => ({ slug: lot.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lot = getLotBySlug(slug);
  if (!lot) return { title: "Лот не найден" };
  return {
    title: `${lot.title} · Лот ${lot.lotNumber}`,
    description: lot.description[0],
  };
}

function LotFallback() {
  return (
    <div className="container-page py-8 md:py-12">
      <div className="surface h-10 w-64 animate-pulse rounded-full" />
      <div className="mt-6 surface h-14 w-full max-w-xl animate-pulse rounded-2xl" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.8fr]">
        <div className="surface aspect-[16/10] animate-pulse rounded-[1.5rem]" />
        <div className="surface h-[28rem] animate-pulse rounded-[1.5rem]" />
      </div>
    </div>
  );
}

async function LotContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lot = getLotBySlug(slug);
  if (!lot) notFound();

  const status = lot.status;
  const related = getRelatedLots(lot);
  const statusLabel =
    status === "ending"
      ? "Скоро финиш"
      : status === "live"
        ? "Идут торги"
        : status === "scheduled"
          ? "Скоро старт"
          : "Завершён";

  return (
    <div className="container-page py-8 md:py-12">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[color:var(--muted)]">
        <Link href="/" className="hover:text-[color:var(--brand)]">
          Главная
        </Link>
        <span>/</span>
        <Link href="/auctions" className="hover:text-[color:var(--brand)]">
          Аукционы
        </Link>
        <span>/</span>
        <span className="text-[color:var(--ink-soft)]">{lot.title}</span>
      </nav>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
            <span>Лот № {lot.lotNumber}</span>
            <span>·</span>
            <span>{categoryLabels[lot.category]}</span>
            {lot.damaged ? (
              <>
                <span>·</span>
                <span className="text-[color:var(--hot)]">Аварийный</span>
              </>
            ) : null}
          </div>
          <h1 className="display mt-2 text-3xl text-[color:var(--brand)] md:text-5xl">
            {lot.title}
          </h1>
          <p className="mt-2 text-[color:var(--ink-soft)]">
            {lot.location} · {formatKm(lot.specs.mileage)} · {lot.specs.fuel}
          </p>
        </div>
        <WatchButton slug={lot.slug} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.8fr]">
        <div className="space-y-8">
          <LotGallery images={lot.images} title={lot.title} />

          <section className="surface rounded-[1.5rem] p-5 md:p-6">
            <h2 className="display text-2xl text-[color:var(--brand)]">Спецификации</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["Год", lot.specs.year],
                ["Марка", lot.specs.make],
                ["Модель", lot.specs.model],
                ["VIN", lot.specs.vin ?? "—"],
                ["Топливо", lot.specs.fuel],
                ["Пробег", formatKm(lot.specs.mileage)],
                [
                  "Объём",
                  lot.specs.engineCc ? `${formatNumber(lot.specs.engineCc)} см³` : "—",
                ],
                ["КПП", lot.specs.transmission],
                ["Привод", lot.specs.drive],
                ["Цвет", lot.specs.color ?? "—"],
                ["Статус", statusLabel],
              ].map(([label, value]) => (
                <div
                  key={String(label)}
                  className="flex items-baseline justify-between gap-3 border-b border-[color:var(--line)] pb-2 text-sm"
                >
                  <dt className="text-[color:var(--muted)]">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {lot.options.length > 0 ? (
            <section className="surface rounded-[1.5rem] p-5 md:p-6">
              <h2 className="display text-2xl text-[color:var(--brand)]">Опции</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {lot.options.map((option) => (
                  <span
                    key={option}
                    className="rounded-full border border-[color:var(--line)] bg-[color:var(--bg-soft)] px-3 py-1.5 text-sm"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          <section className="surface rounded-[1.5rem] p-5 md:p-6">
            <h2 className="display text-2xl text-[color:var(--brand)]">Описание</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-[color:var(--ink-soft)]">
              {lot.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </div>

        <Suspense fallback={<div className="surface h-[28rem] rounded-[1.5rem]" />}>
          <BidPanel lot={lot} />
        </Suspense>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="display text-3xl text-[color:var(--brand)]">Похожие лоты</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <LotCard key={item.id} lot={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function LotPage({ params }: PageProps<"/lots/[slug]">) {
  return (
    <Suspense fallback={<LotFallback />}>
      <LotContent params={params} />
    </Suspense>
  );
}
