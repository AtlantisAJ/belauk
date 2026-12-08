"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getWatchlist } from "@/lib/storage";

const nav = [
  { href: "/auctions", label: "Аукционы" },
  { href: "/how", label: "Как это работает" },
  { href: "/faq", label: "Вопрос — ответ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [watchCount, setWatchCount] = useState(0);

  useEffect(() => {
    const sync = () => setWatchCount(getWatchlist().length);
    sync();
    window.addEventListener("belauk-storage", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("belauk-storage", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--line)]/80 bg-[color:color-mix(in_oklab,var(--bg-soft)_82%,transparent)] backdrop-blur-xl">
      <div className="container-page flex h-[var(--header)] items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[color:var(--brand)] text-[color:var(--accent)] shadow-[0_10px_30px_rgba(22,53,44,0.35)] transition group-hover:scale-[1.03]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M14.5 4.5 9 9.2l2.1 2.1-6.6 6.6 1.6 1.6 6.6-6.6 2.1 2.1 4.7-5.5-5-5Z" />
            </svg>
          </span>
          <span className="leading-none">
            <span className="display block text-[1.35rem] text-[color:var(--brand)]">
              БелАукцион
            </span>
            <span className="mt-1 block text-[0.68rem] uppercase tracking-[0.18em] text-[color:var(--muted)]">
              интернет-аукцион
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm transition ${
                  active
                    ? "bg-[color:var(--brand)] text-white"
                    : "text-[color:var(--ink-soft)] hover:bg-black/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/watchlist"
            className="relative rounded-full border border-[color:var(--line)] bg-white/70 px-3 py-2 text-sm text-[color:var(--ink-soft)] transition hover:border-[color:var(--brand)]"
          >
            Закладки
            {watchCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[color:var(--accent)] px-1 text-[0.65rem] font-semibold text-[color:var(--brand)]">
                {watchCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/login"
            className="hidden rounded-full bg-[color:var(--brand)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[color:var(--brand-soft)] sm:inline-flex"
          >
            Войти
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] bg-white/70 md:hidden"
            aria-label="Меню"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Меню</span>
            <span className="flex w-4 flex-col gap-1">
              <span className="h-0.5 rounded bg-[color:var(--ink)]" />
              <span className="h-0.5 rounded bg-[color:var(--ink)]" />
              <span className="h-0.5 rounded bg-[color:var(--ink)]" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[color:var(--line)] bg-[color:var(--bg-soft)] md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-[color:var(--ink-soft)] hover:bg-white"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/login" className="rounded-xl px-3 py-3 text-[color:var(--brand)]">
              Войти / Регистрация
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
