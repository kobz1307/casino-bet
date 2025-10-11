const legalBlocks = [
  {
    title: 'ФЗ-244 и лицензирование',
    body:
      'Платформа ориентирована на российский регулятор: прописаны требования по размещению серверов, интеграция с ЕЦУПИС и хранение логов для проверок. В демо-версии задействованы mock-сервисы.'
  },
  {
    title: 'KYC / AML',
    body:
      'Настроены базовые проверки пользователей: верификация паспорта, контроль источника средств, проверка против списков Росфинмониторинга. Все проверки выполняются без отправки данных вне демо.'
  },
  {
    title: 'Ответственная игра',
    body:
      'Доступны лимиты по депозитам и ставкам, уведомления о рисках, функция самоисключения и отображение таймеров сессии.'
  },
  {
    title: 'Техническая инфраструктура',
    body:
      'Next.js 14, App Router, типизация TypeScript, состояние моделируется через кастомный стор в духе Zustand. Таймеры и события имитируют WebSocket-события round:update и reveal.'
  }
];

export default function LegalPage() {
  return (
    <div className="legal">
      <header className="legal__header">
        <span className="legal__eyebrow">Legal & Compliance</span>
        <h1 className="legal__title">Политика CryptoBet Arena</h1>
        <p className="legal__copy">
          Мы создаём демонстрационную арену интерактивных пари, где все операции — заглушки. Это позволяет прорабатывать UX,
          визуал и протокол commit → reveal без обработки реальных средств, но при этом соблюдать архитектурные требования ФЗ-244.
        </p>
      </header>
      <div className="legal__grid">
        {legalBlocks.map((item) => (
          <article key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
