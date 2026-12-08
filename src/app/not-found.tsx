import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="display text-6xl text-[color:var(--accent)]">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-[color:var(--brand)]">Лот или страница не найдены</h1>
      <Link
        href="/auctions"
        className="mt-8 inline-flex rounded-full bg-[color:var(--brand)] px-5 py-3 text-sm font-medium text-white"
      >
        К аукционам
      </Link>
    </div>
  );
}
