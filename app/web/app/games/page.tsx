const games = [
  { slug: 'roulette-fx', title: 'Roulette-FX', description: 'Европейская рулетка с прозрачным commit-reveal.' },
  { slug: 'card-fx-21', title: 'Card-FX: 21 Arena', description: 'Дуэльные блэкджек-раунды без дилера.' },
  { slug: 'dice-fx', title: 'Dice-FX', description: 'Два кубика, рассчитанные по seed:salt.' },
  { slug: 'crash-fx', title: 'Crash-FX', description: 'Рост коэффициента до взрыва.' },
  { slug: 'spin-fx', title: 'Spin-FX', description: 'Трёхбарабанный слот с настраиваемыми выплатами.' },
  { slug: 'coin-fx', title: 'Coin-FX', description: 'Орел или решка из первого бита хэша.' },
  { slug: 'hi-lo-fx', title: 'Hi-Lo-FX', description: 'Угадай, выше или ниже следующая карта.' },
  { slug: 'poker-fx', title: 'Poker-FX (High Card)', description: 'Сравнение старшинства карт для двух рук.' },
  { slug: 'penalty-fx', title: 'Penalty-FX', description: 'Исход удара: гол, сейв или мимо.' },
  { slug: 'knockout-fx', title: 'Knockout-FX', description: 'Победитель и раунд в формате MMA.' },
  { slug: 'ring-fx', title: 'Ring-FX', description: 'Очковый поединок и судейское решение.' }
];

export default function GamesPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Игровая арена</h1>
        <p className="text-[color:var(--muted)]">Каталог дисциплин бета-версии CryptoBet Arena.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {games.map((game) => (
          <a
            key={game.slug}
            href={`/games/${game.slug}`}
            className="flex flex-col gap-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 transition hover:border-[color:var(--accent)]"
          >
            <span className="text-lg font-medium">{game.title}</span>
            <span className="text-sm text-[color:var(--muted)]">{game.description}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
