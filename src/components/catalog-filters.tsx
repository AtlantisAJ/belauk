"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { categories } from "@/lib/lots";

export function CatalogFilters({ locations }: { locations: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    startTransition(() => {
      router.push(`/auctions?${params.toString()}`);
    });
  }

  return (
    <form
      className={`surface grid gap-3 rounded-[1.35rem] p-4 md:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] ${
        pending ? "opacity-70" : ""
      }`}
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const params = new URLSearchParams();
        for (const [key, value] of form.entries()) {
          if (typeof value === "string" && value && value !== "all") params.set(key, value);
        }
        startTransition(() => {
          router.push(`/auctions?${params.toString()}`);
        });
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Поиск
        </span>
        <input
          name="q"
          defaultValue={searchParams.get("q") ?? ""}
          placeholder="Марка, модель, номер лота"
          className="w-full rounded-xl border border-[color:var(--line)] bg-white px-3 py-2.5 outline-none ring-[color:var(--accent)] focus:ring-2"
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Категория
        </span>
        <select
          name="category"
          defaultValue={searchParams.get("category") ?? "all"}
          onChange={(event) => update("category", event.target.value)}
          className="w-full rounded-xl border border-[color:var(--line)] bg-white px-3 py-2.5"
        >
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Город
        </span>
        <select
          name="location"
          defaultValue={searchParams.get("location") ?? ""}
          onChange={(event) => update("location", event.target.value)}
          className="w-full rounded-xl border border-[color:var(--line)] bg-white px-3 py-2.5"
        >
          <option value="">Все</option>
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Состояние
        </span>
        <select
          name="damaged"
          defaultValue={searchParams.get("damaged") ?? ""}
          onChange={(event) => update("damaged", event.target.value)}
          className="w-full rounded-xl border border-[color:var(--line)] bg-white px-3 py-2.5"
        >
          <option value="">Любое</option>
          <option value="0">Без ДТП</option>
          <option value="1">Аварийные</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Сортировка
        </span>
        <select
          name="sort"
          defaultValue={searchParams.get("sort") ?? "featured"}
          onChange={(event) => update("sort", event.target.value)}
          className="w-full rounded-xl border border-[color:var(--line)] bg-white px-3 py-2.5"
        >
          <option value="featured">Сначала топ</option>
          <option value="ending">Скоро финиш</option>
          <option value="price-asc">Цена ↑</option>
          <option value="price-desc">Цена ↓</option>
        </select>
      </label>

      <button
        type="submit"
        className="rounded-xl bg-[color:var(--brand)] px-4 py-2.5 text-sm font-medium text-white md:col-span-full md:w-fit"
      >
        Применить фильтры
      </button>
    </form>
  );
}
