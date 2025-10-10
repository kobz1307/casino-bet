export default function AuthPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Вход и регистрация</h1>
        <p className="text-[color:var(--muted)]">В бета-версии используется mock-авторизация по номеру телефона.</p>
      </header>
      <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6 text-sm text-[color:var(--muted)]">
        <p>
          Форма авторизации появится в будущих итерациях. Она будет включать отправку кода подтверждения через mock-ЕЦУПИС и
          выдачу JWT токена.
        </p>
      </div>
    </section>
  );
}
