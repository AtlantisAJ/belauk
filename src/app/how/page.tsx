import Link from "next/link";

export const metadata = {
  title: "Как это работает",
};

const steps = [
  {
    n: "01",
    title: "Выберите лот",
    text: "Откройте каталог, отфильтруйте по категории или городу, сравните пробег и таймер.",
  },
  {
    n: "02",
    title: "Осмотрите объект",
    text: "Приезжайте на площадку или изучайте фото/описание. Для аварийных лотов это обязательно.",
  },
  {
    n: "03",
    title: "Сделайте ставку",
    text: "Укажите сумму не ниже текущей ставки + шаг. Следите за таймером до финиша.",
  },
  {
    n: "04",
    title: "Оформите победу",
    text: "Если ваша ставка выиграла и продавец подтвердил — оплата и документы через организатора.",
  },
];

export default function HowPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Гид</p>
        <h1 className="display mt-2 text-4xl text-[color:var(--brand)] md:text-5xl">
          Как это работает
        </h1>
        <p className="mt-3 text-[color:var(--ink-soft)]">
          Четыре шага вместо квеста по WordPress-плагинам.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {steps.map((step) => (
          <article key={step.n} className="surface rounded-[1.5rem] p-6">
            <p className="display text-4xl text-[color:var(--accent)]">{step.n}</p>
            <h2 className="mt-3 text-xl font-semibold text-[color:var(--brand)]">{step.title}</h2>
            <p className="mt-2 leading-relaxed text-[color:var(--ink-soft)]">{step.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/auctions"
          className="inline-flex rounded-full bg-[color:var(--brand)] px-6 py-3 text-sm font-medium text-white"
        >
          Перейти к лотам
        </Link>
      </div>
    </div>
  );
}
