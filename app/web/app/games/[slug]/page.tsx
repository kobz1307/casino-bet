interface GamePageProps {
  params: {
    slug: string;
  };
}

const gameMeta: Record<string, { title: string; summary: string }> = {
  'roulette-fx': { title: 'Roulette-FX', summary: 'Европейская рулетка с публичным seed/salt.' },
  'card-fx-21': { title: 'Card-FX: 21 Arena', summary: 'Дуэльное противостояние в формате 21 очко.' },
  'dice-fx': { title: 'Dice-FX', summary: 'Сумма двух кубиков и проверяемая честность.' },
  'crash-fx': { title: 'Crash-FX', summary: 'Коэффициент растёт до взрыва — успей выйти.' },
  'spin-fx': { title: 'Spin-FX', summary: 'Неоновый слот с конфигурируемыми выплатами.' },
  'coin-fx': { title: 'Coin-FX', summary: 'Бросок монеты на основе первого бита хэша.' },
  'hi-lo-fx': { title: 'Hi-Lo-FX', summary: 'Выше или ниже следующая карта?' },
  'poker-fx': { title: 'Poker-FX (High Card)', summary: 'Сравнение старшинства двух карт.' },
  'penalty-fx': { title: 'Penalty-FX', summary: 'Виртуальный пенальти: гол, сейв или мимо.' },
  'knockout-fx': { title: 'Knockout-FX', summary: 'MMA-дуэль с предсказанием раунда и исхода.' },
  'ring-fx': { title: 'Ring-FX', summary: 'Очковый поединок с решением судей.' }
};

export default function GamePage({ params }: GamePageProps) {
  const game = gameMeta[params.slug] ?? { title: params.slug, summary: 'Описание появится позже.' };

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <a className="text-sm text-[color:var(--muted)]" href="/games">
          ← Назад к списку игр
        </a>
        <h1 className="text-3xl font-semibold">{game.title}</h1>
        <p className="max-w-2xl text-[color:var(--muted)]">{game.summary}</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6 text-sm text-[color:var(--muted)]">
          <p>
            Здесь будет визуализация раунда и реальное подключение к WebSocket для commit → lock → reveal. В бета-инициализации мы
            показываем заглушку с описанием дисциплины.
          </p>
        </div>
        <aside className="flex flex-col gap-4 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6 text-sm text-[color:var(--muted)]">
          <div>
            <h2 className="text-lg font-medium text-white">Панель ставок (заглушка)</h2>
            <p>Интерактивное размещение ставок появится в последующих итерациях.</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white">Статусы раунда</h3>
            <ul className="list-disc space-y-1 pl-5">
              <li>Commit публикуется при создании события.</li>
              <li>Lock закрывает новые ставки за 5 секунд до старта.</li>
              <li>Reveal раскрывает seed + salt и вычисленный результат.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
