const betHistory = [
  { id: 'bet1', game: 'Roulette-FX', outcome: 'RED', amount: 5000, status: 'PENDING' },
  { id: 'bet2', game: 'Coin-FX', outcome: 'HEADS', amount: 2500, status: 'WON' }
];

export default function HistoryPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">История</h1>
        <p className="text-[color:var(--muted)]">Отчёт о событиях и ставках будет подключён к API. Сейчас отображены демо-данные.</p>
      </header>
      <div className="overflow-hidden rounded-2xl border border-[color:var(--line)]">
        <table className="min-w-full divide-y divide-[color:var(--line)] text-sm">
          <thead className="bg-[color:var(--panel)] text-left text-xs uppercase tracking-wide text-[color:var(--muted)]">
            <tr>
              <th className="px-4 py-3">Ставка</th>
              <th className="px-4 py-3">Игра</th>
              <th className="px-4 py-3">Исход</th>
              <th className="px-4 py-3">Сумма, ₽</th>
              <th className="px-4 py-3">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--line)] bg-[color:var(--panel)] text-[color:var(--muted)]">
            {betHistory.map((bet) => (
              <tr key={bet.id}>
                <td className="px-4 py-3 font-mono text-xs text-white">{bet.id}</td>
                <td className="px-4 py-3">{bet.game}</td>
                <td className="px-4 py-3">{bet.outcome}</td>
                <td className="px-4 py-3">{(bet.amount / 100).toFixed(2)}</td>
                <td className="px-4 py-3">{bet.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
