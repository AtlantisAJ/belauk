export const metadata = {
  title: "Вопрос — ответ",
};

const faqs = [
  {
    q: "Как участвовать в торгах?",
    a: "Зарегистрируйтесь, подтвердите контакты, найдите лот и сделайте ставку не ниже текущей + шаг. В этой демо-копии ставки сохраняются локально в браузере.",
  },
  {
    q: "Что входит в итоговую цену?",
    a: "Максимальная ставка победителя плюс сбор аукциона. На оригинальном сайте детали описаны на странице сбора.",
  },
  {
    q: "Можно ли осмотреть авто до ставки?",
    a: "Да. Лоты обычно стоят на площадке в Минске (ул. Будславская). Осмотр — лучший способ не купить «кота в мешке».",
  },
  {
    q: "Чем аварийный лот отличается от обычного?",
    a: "У аварийных лотов есть повреждения после ДТП или страхового случая. Цена ниже, но нужен расчёт ремонта и проверка скрытых дефектов.",
  },
  {
    q: "Это официальный сайт belauction.by?",
    a: "Нет. Это независимая redesign-копия витрины для демонстрации нормального UX. Боевые платежи и юридические сделки здесь не проводятся.",
  },
];

export default function FaqPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">Информация</p>
        <h1 className="display mt-2 text-4xl text-[color:var(--brand)] md:text-5xl">
          Вопрос — ответ
        </h1>
        <p className="mt-3 text-[color:var(--ink-soft)]">
          Короткие ответы без простыней мелким шрифтом в сайдбаре.
        </p>
      </div>

      <div className="mt-10 max-w-3xl space-y-4">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="surface group rounded-[1.25rem] px-5 py-4 open:pb-5"
          >
            <summary className="cursor-pointer list-none text-lg font-semibold text-[color:var(--brand)] marker:content-none">
              <span className="flex items-center justify-between gap-4">
                {item.q}
                <span className="text-[color:var(--muted)] transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-[color:var(--ink-soft)]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
