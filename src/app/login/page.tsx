"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [done, setDone] = useState(false);

  return (
    <div className="container-page flex justify-center py-14 md:py-20">
      <div className="surface w-full max-w-md rounded-[1.6rem] p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Аккаунт</p>
        <h1 className="display mt-2 text-3xl text-[color:var(--brand)]">
          {mode === "login" ? "Войти" : "Регистрация"}
        </h1>
        <p className="mt-2 text-sm text-[color:var(--ink-soft)]">
          Демо-форма. Настоящая авторизация на боевой площадке не подключается.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full bg-[color:var(--bg)] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setDone(false);
            }}
            className={`rounded-full px-3 py-2 text-sm ${
              mode === "login" ? "bg-white shadow-sm" : "text-[color:var(--muted)]"
            }`}
          >
            Вход
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setDone(false);
            }}
            className={`rounded-full px-3 py-2 text-sm ${
              mode === "register" ? "bg-white shadow-sm" : "text-[color:var(--muted)]"
            }`}
          >
            Регистрация
          </button>
        </div>

        {done ? (
          <div className="mt-6 rounded-2xl bg-[color:var(--brand)]/8 p-4 text-sm text-[color:var(--brand)]">
            Готово для демо. Можно возвращаться к{" "}
            <Link href="/auctions" className="underline">
              лотам
            </Link>
            .
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setDone(true);
            }}
          >
            {mode === "register" ? (
              <label className="block space-y-1.5 text-sm">
                <span>Имя</span>
                <input
                  required
                  className="w-full rounded-xl border border-[color:var(--line)] px-3 py-2.5 outline-none ring-[color:var(--accent)] focus:ring-2"
                />
              </label>
            ) : null}
            <label className="block space-y-1.5 text-sm">
              <span>Email или телефон</span>
              <input
                required
                type="text"
                className="w-full rounded-xl border border-[color:var(--line)] px-3 py-2.5 outline-none ring-[color:var(--accent)] focus:ring-2"
              />
            </label>
            <label className="block space-y-1.5 text-sm">
              <span>Пароль</span>
              <input
                required
                type="password"
                className="w-full rounded-xl border border-[color:var(--line)] px-3 py-2.5 outline-none ring-[color:var(--accent)] focus:ring-2"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-[color:var(--brand)] px-4 py-3 text-sm font-medium text-white"
            >
              {mode === "login" ? "Войти" : "Создать аккаунт"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
