import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Countdown } from "@/components/countdown";
import { formatByn, formatKm } from "@/lib/format";
import { categoryLabels, type Lot } from "@/lib/lots";

const statusMap = {
  live: { label: "Идут торги", className: "live-dot text-[#166534]" },
  ending: { label: "Скоро финиш", className: "text-[color:var(--hot)]" },
  scheduled: { label: "Скоро старт", className: "text-[color:var(--muted)]" },
  sold: { label: "Завершён", className: "text-[color:var(--muted)]" },
};

export function LotCard({ lot }: { lot: Lot }) {
  const meta = statusMap[lot.status];

  return (
    <article className="group overflow-hidden rounded-[1.35rem] border border-[color:var(--line)] bg-white/80 shadow-[0_10px_30px_rgba(18,22,28,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(18,22,28,0.1)]">
      <Link href={`/lots/${lot.slug}`} className="block">
        <div className="relative aspect-[16/11] overflow-hidden bg-[#dfe5eb]">
          <Image
            src={lot.images[0]}
            alt={lot.title}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-medium text-[color:var(--brand)] backdrop-blur">
              № {lot.lotNumber}
            </span>
            {lot.damaged ? (
              <span className="rounded-full bg-[color:var(--hot)] px-2.5 py-1 text-[0.7rem] font-medium text-white">
                Аварийный
              </span>
            ) : null}
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
            <p className={`text-xs font-medium ${meta.className}`}>{meta.label}</p>
            <Suspense fallback={<span className="text-sm text-white/70">…</span>}>
              <Countdown endsAt={lot.endsAt} compact />
            </Suspense>
          </div>
        </div>
        <div className="space-y-3 p-4">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--muted)]">
              {categoryLabels[lot.category]} · {lot.location}
            </p>
            <h3 className="mt-1 text-lg font-semibold leading-snug text-[color:var(--ink)]">
              {lot.title}
            </h3>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-[color:var(--muted)]">Текущая ставка</p>
              <p className="display text-2xl text-[color:var(--brand)]">
                {formatByn(lot.currentBid)}
              </p>
            </div>
            <div className="text-right text-xs text-[color:var(--muted)]">
              <p>{formatKm(lot.specs.mileage)}</p>
              <p className="mt-1">{lot.bidsCount} ставок</p>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
