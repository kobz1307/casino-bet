import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Russo_One } from 'next/font/google';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

import './globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });
const russo = Russo_One({ weight: '400', subsets: ['latin', 'cyrillic'], variable: '--font-russo' });

export const metadata: Metadata = {
  title: 'CryptoBet Arena — Black-Luxe Platform',
  description:
    'CryptoBet Arena — интерактивная платформа пари с commit → reveal протоколом, визуализациями и Black-Luxe эстетикой.'
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru" className={`${inter.variable} ${russo.variable}`}>
      <body className="cb-body">
        <div className="cb-shell">
          <div className="cb-shell__backdrop" />
          <Header />
          <main className="cb-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
