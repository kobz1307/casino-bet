import type { Metadata } from 'next';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'CryptoBet Arena',
  description: 'Платформа интерактивных пари с честным commit-reveal механизмом.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-black text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-10">
          <Header />
          <main className="flex-1 py-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
