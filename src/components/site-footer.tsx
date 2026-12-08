import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[color:var(--line)] bg-[color:var(--brand)] text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="display text-3xl text-[color:var(--accent)]">БелАукцион</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            Рабочая копия витрины интернет-аукциона Беларуси: лоты, таймеры, ставки и закладки —
            без WordPress-зоопарка 2014 года.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/45">Разделы</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white/80">
            <Link href="/auctions" className="hover:text-[color:var(--accent)]">
              Активные лоты
            </Link>
            <Link href="/how" className="hover:text-[color:var(--accent)]">
              Как делать ставки
            </Link>
            <Link href="/faq" className="hover:text-[color:var(--accent)]">
              FAQ
            </Link>
            <Link href="/watchlist" className="hover:text-[color:var(--accent)]">
              Закладки
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/45">Контакты (демо)</p>
          <div className="mt-4 space-y-2 text-sm text-white/80">
            <p>ул. Будславская, 19-308, Минск</p>
            <a href="tel:+375299079911" className="block hover:text-[color:var(--accent)]">
              +375 (29) 907-99-11
            </a>
            <a href="mailto:belauction.by@gmail.com" className="block hover:text-[color:var(--accent)]">
              belauction.by@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 БелАукцион — redesign demo</p>
          <p>Данные лотов условные, ставки локальные в браузере</p>
        </div>
      </div>
    </footer>
  );
}
