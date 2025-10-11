export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="cb-footer">
      <div className="cb-footer__inner">
        <div className="cb-footer__headline">
          <span className="cb-footer__brand">© {year} CryptoBet Arena</span>
          <ul className="cb-footer__tags" aria-label="Политика">
            <li>Responsible Play</li>
            <li>18+</li>
            <li>Mock ЕЦУПИС</li>
          </ul>
        </div>
        <p className="cb-footer__copy">
          CryptoBet Arena действует в рамках модели commit → reveal и соблюдает требования ФЗ-244. Все операции в демо-версии
          являются заглушками и используются исключительно для тестирования UX без обработки реальных платежей.
        </p>
      </div>
    </footer>
  );
}
