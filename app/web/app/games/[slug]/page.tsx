import { notFound } from 'next/navigation';

import { GameClient } from './GameClient';
import { games, getGameBySlug } from '@/lib/games';

interface GamePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default function GamePage({ params }: GamePageProps) {
  const game = getGameBySlug(params.slug);
  if (!game) {
    notFound();
  }

  return <GameClient game={game} />;
}
