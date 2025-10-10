const sections = [
  {
    title: 'Юридический статус',
    body: 'CryptoBet Arena позиционируется как платформа интерактивных пари в соответствии с ФЗ-244. В бета-версии отсутствуют реальные выплаты и подключён mock-ЕЦУПИС.'
  },
  {
    title: 'Ограничения 18+',
    body: 'Регистрация и участие доступны только пользователям старше 18 лет. На платформе предусмотрены механизмы самоограничения.'
  },
  {
    title: 'Ответственная игра',
    body: 'Мы поддерживаем инициативы по ответственной игре и рекомендуем устанавливать лимиты по времени и суммам.'
  }
];

export default function RulesPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Правила и условия</h1>
        <p className="text-[color:var(--muted)]">Ключевые положения бета-версии платформы.</p>
      </header>
      <div className="space-y-4">
        {sections.map((section) => (
          <article key={section.title} className="space-y-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6">
            <h2 className="text-xl font-medium text-white">{section.title}</h2>
            <p className="text-sm text-[color:var(--muted)]">{section.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
