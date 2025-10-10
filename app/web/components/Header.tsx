const navItems = [
  { href: '/games', label: 'Игры' },
  { href: '/proof', label: 'Proof' },
  { href: '/rules', label: 'Правила' },
  { href: '/history', label: 'История' }
];

export function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-[color:var(--line)] pb-6">
      <div className="flex items-center justify-between">
        <a href="/" className="text-xl font-semibold text-white">
          CryptoBet Arena
        </a>
        <div className="rounded-full border border-[color:var(--danger)] px-3 py-1 text-xs text-[color:var(--danger)]">
          18+
        </div>
      </div>
      <nav className="flex flex-wrap gap-3 text-sm text-[color:var(--muted)]">
        {navItems.map((item) => (
          <a key={item.href} className="rounded-lg px-3 py-1 transition hover:bg-[color:var(--line)]" href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
