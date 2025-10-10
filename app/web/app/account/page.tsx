const mockStatus = {
  kyc: 'PENDING',
  aml: 'CLEARED',
  selfExclusion: false
};

export default function AccountPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Личный кабинет</h1>
        <p className="text-[color:var(--muted)]">Здесь будут отображаться статусы KYC/AML и лимиты пользователя.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="space-y-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6">
          <h2 className="text-lg font-medium text-white">Статусы проверки</h2>
          <ul className="space-y-1 text-sm text-[color:var(--muted)]">
            <li>KYC: {mockStatus.kyc}</li>
            <li>AML: {mockStatus.aml}</li>
            <li>Самоограничение: {mockStatus.selfExclusion ? 'Активно' : 'Не активировано'}</li>
          </ul>
        </article>
        <article className="space-y-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6 text-sm text-[color:var(--muted)]">
          <h2 className="text-lg font-medium text-white">Баланс и лимиты</h2>
          <p>Информация о балансе в RUB появится после интеграции mock-ЕЦУПИС.</p>
        </article>
      </div>
    </section>
  );
}
