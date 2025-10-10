const featureList = [
  'Commit → lock → reveal с публичным Proof-of-Fairness',
  '11 дисциплин визуализации с циклами по 30 секунд',
  'Оплата только в RUB через mock ЕЦУПИС',
  'Базовый AML/KYC flow и ограничения 18+',
  'Веб-клиент на Next.js 14 и real-time WebSocket'
];

export default function HomePage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-[color:var(--line)] px-3 py-1 text-sm text-[color:var(--accent)]">
          Beta
        </span>
        <h1 className="text-4xl font-semibold">CryptoBet Arena</h1>
        <p className="max-w-2xl text-lg text-[color:var(--muted)]">
          Платформа интерактивных пари для российского рынка с прозрачным commit-reveal механизмом и визуализацией казино.
        </p>
      </header>
      <ul className="grid gap-4 md:grid-cols-2">
        {featureList.map((item) => (
          <li key={item} className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 text-sm text-[color:var(--muted)]">
            {item}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <a className="rounded-lg bg-[color:var(--accent)] px-5 py-2 text-sm font-medium text-black" href="/games">
          Перейти к играм
        </a>
        <a className="rounded-lg border border-[color:var(--accent)] px-5 py-2 text-sm font-medium text-[color:var(--accent)]" href="/proof">
          Проверить честность
        </a>
      </div>
    </section>
  );
}
