import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "@/components/hero-search";
import { LotCard } from "@/components/lot-card";
import { formatNumber } from "@/lib/format";
import { getFeaturedLots, lots } from "@/lib/lots";

const heroImage =
  "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131713986.jpg";

export default function HomePage() {
  const featured = getFeaturedLots().slice(0, 6);
  const liveCount = lots.filter((lot) => lot.status !== "sold").length;

  return (
    <>
      <section className="grain relative isolate min-h-[calc(100svh-var(--header))] overflow-hidden">
        <Image
          src={heroImage}
          alt="Площадка автомобилей"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,16,14,0.82)_0%,rgba(10,16,14,0.55)_45%,rgba(10,16,14,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(198,146,20,0.22),transparent_40%)]" />

        <div className="container-page relative z-[2] flex min-h-[calc(100svh-var(--header))] flex-col justify-end pb-16 pt-20 md:pb-20">
          <p className="animate-rise display text-[clamp(3rem,10vw,7.5rem)] text-white">
            БелАукцион
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-2xl text-[clamp(1.4rem,3vw,2.2rem)] font-medium leading-tight text-white/92">
            Интернет-аукцион, на котором наконец удобно выбирать лот и ставить ставку.
          </h1>
          <p className="animate-rise-delay mt-4 max-w-xl text-base text-white/70 md:text-lg">
            Живые торги по авто, аварийным лотам и технике — без Bootstrap 3 и без боли.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <HeroSearch />
            <Link
              href="/auctions"
              className="animate-rise-delay-2 inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              Смотреть {formatNumber(liveCount)} лотов
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-20">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Сейчас на торгах
            </p>
            <h2 className="display mt-2 text-3xl text-[color:var(--brand)] md:text-4xl">
              Горячие лоты
            </h2>
          </div>
          <Link
            href="/auctions?sort=ending"
            className="text-sm font-medium text-[color:var(--brand)] underline-offset-4 hover:underline"
          >
            Скоро завершатся →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((lot) => (
            <LotCard key={lot.id} lot={lot} />
          ))}
        </div>
      </section>

      <section className="border-y border-[color:var(--line)] bg-white/55">
        <div className="container-page grid gap-8 py-16 md:grid-cols-3 md:gap-10">
          {[
            {
              title: "Прозрачные торги",
              text: "Таймер, шаг ставки и история ставок на одном экране — без охоты по сайдбарам.",
            },
            {
              title: "Фильтры, которые работают",
              text: "Марка, категория, аварийность, город и сортировка по финишу или цене.",
            },
            {
              title: "Мобильный без компромиссов",
              text: "Каталог и карточка лота читаются на телефоне так же ясно, как на десктопе.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="display text-2xl text-[color:var(--brand)]">{item.title}</h3>
              <p className="mt-3 text-[color:var(--ink-soft)] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Услуги</p>
          <h2 className="display mt-2 text-3xl text-[color:var(--brand)] md:text-4xl">
            Авто из США, Кореи и Европы
          </h2>
          <p className="mt-4 max-w-xl text-[color:var(--ink-soft)] leading-relaxed">
            Подбор, покупка и доставка. В демо — понятная витрина услуг рядом с аукционом, без
            баннеров «ищем разработчика» в шапке.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/how"
              className="rounded-full bg-[color:var(--brand)] px-5 py-3 text-sm font-medium text-white"
            >
              Как участвовать
            </Link>
            <Link
              href="/faq"
              className="rounded-full border border-[color:var(--line)] bg-white px-5 py-3 text-sm font-medium"
            >
              FAQ
            </Link>
          </div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-[1.6rem]">
          <Image
            src="https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141235816.jpg"
            alt="Автомобиль на вечерней дороге"
            fill
            sizes="(max-width:768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
