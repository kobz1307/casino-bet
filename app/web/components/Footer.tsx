export function Footer() {
  return (
    <footer className="mt-12 border-t border-[color:var(--line)] pt-6 text-xs text-[color:var(--muted)]">
      <p>© {new Date().getFullYear()} CryptoBet Arena. Все права защищены.</p>
      <p className="mt-2">Бета-версия. Все платежи и авторизация выполняются через mock-сервисы.</p>
    </footer>
  );
}
