import Link from 'next/link';

import { GameCard } from '@/components/GameCard';
import { ProofForm } from '@/components/ProofForm';
import { games } from '@/lib/games';

const heroHighlights = [
  'Commit → lock → reveal с публичной проверкой SHA-256',
  '11 дисциплин с циклами по 30 секунд и live-анимациями',
  'Mock-подключение к Socket.IO для round:update и reveal',
  'Адаптивный Black-Luxe интерфейс и KYC/AML контроль'
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__badge">CryptoBet Arena</div>
        <h1 className="home__title">Black-Luxe 3D betting arena</h1>
        <p className="home__subtitle">
          Коммит-сначала, reveal-позже. Погрузитесь в кинематографичную арену пари с визуализациями казино, честным протоколом
          и адаптивным UX под ФЗ-244.
        </p>
        <div className="home__actions">
          <Link href="/games" className="home__cta">
            Каталог игр
          </Link>
          <Link href="/proof" className="home__cta home__cta--ghost">
            Проверить честность
          </Link>
        </div>
        <ul className="home__highlights">
          {heroHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="home__catalog">
        <div className="home__section-head">
          <div>
            <span className="home__eyebrow">Каталог</span>
            <h2 className="home__section-title">11 дисциплин CryptoBet Arena</h2>
          </div>
          <p className="home__section-copy">
            От неоновой рулетки и Crash-графиков до башни Tower Crash — каждая игра подключена к commit → reveal пайплайну и имеет
            собственный визуальный стиль.
          </p>
        </div>
        <div className="home__grid">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      <section className="home__proof">
        <div className="home__section-head">
          <div>
            <span className="home__eyebrow">Proof-of-Fairness</span>
            <h2 className="home__section-title">Проверяйте каждый раунд</h2>
          </div>
          <p className="home__section-copy">
            Публикуем commit-хэш до старта. После reveal вы получаете seed, nonce и JSON исхода. Вставьте данные и убедитесь, что
            SHA-256 совпадает. Демо WebSocket транслирует события round:update, reveal и bet:status.
          </p>
        </div>
        <ProofForm />
      </section>

      <section className="home__legal">
        <div className="home__section-head">
          <div>
            <span className="home__eyebrow">Legal & Compliance</span>
            <h2 className="home__section-title">Соответствие ФЗ-244</h2>
          </div>
          <p className="home__section-copy">
            CryptoBet Arena разработана для российского законодательства. Mock-интеграции ЕЦУПИС и проверки AML/KYC позволяют
            протестировать UX безопасно: платежи и идентификация не покидают демо-окружение.
          </p>
        </div>
        <div className="home__legal-grid">
          <article>
            <h3>Ответственная игра</h3>
            <p>
              Ограничения 18+, лимиты по ставкам и режим самоисключения встроены в дизайн. Все уведомления кастомизируются под
              требования регулятора.
            </p>
          </article>
          <article>
            <h3>Протокол commit → reveal</h3>
            <p>
              Каждый раунд описывается структурой JSON с идентификатором, commit-хэшем, seed, proof и outcome. Клиент проверяет
              хэш до раскрытия, а после — воспроизводит визуал.
            </p>
          </article>
          <article>
            <h3>Интеграция API</h3>
            <p>
              REST-заглушки доступны по маршрутам /api/games, /api/rounds и /api/bets. Для Proof используется POST
              /api/proof/verify.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
