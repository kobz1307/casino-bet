import Link from 'next/link';

import { GameCard } from '@/components/GameCard';
import { games } from '@/lib/games';

export default function GamesPage() {
  return (
    <div className="games">
      <header className="games__header">
        <span className="games__eyebrow">Каталог игр</span>
        <h1 className="games__title">Выберите дисциплину CryptoBet Arena</h1>
        <p className="games__copy">
          Каждый раунд длится 30 секунд: commit публикуется мгновенно, за 5 секунд до конца наступает lock, затем reveal раскрывает
          seed, nonce и результат. Кликните карточку, чтобы открыть live-страницу игры.
        </p>
      </header>
      <div className="games__grid">
        {games.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
      <div className="games__footer">
        <span>Нужна правовая информация?</span>
        <Link href="/legal">Перейти в раздел Legal →</Link>
      </div>
    </div>
  );
}
