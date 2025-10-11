import Link from 'next/link';

export function Header() {
  const navItems = [
    { href: '/games', label: 'Игры' },
    { href: '/proof', label: 'Proof-of-Fairness' },
    { href: '/legal', label: 'Право и AML' },
    { href: '/history', label: 'История' }
  ];

  return (
    <header className="cb-header">
      <div className="cb-header__inner">
        <Link href="/" className="cb-header__brand">
          <span className="cb-header__badge">CB</span>
          <span className="cb-header__title">CryptoBet Arena</span>
          <span className="cb-header__subtitle">Black-Luxe 3D platform</span>
        </Link>
        <nav className="cb-header__nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="cb-header__nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="cb-header__age">18+</div>
      </div>
    </header>
  );
}
