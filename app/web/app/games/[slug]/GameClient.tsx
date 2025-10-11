'use client';

import Link from 'next/link';

import { BetSlip } from '@/components/BetSlip';
import { OutcomeViz } from '@/components/OutcomeViz';
import { RoundTimer } from '@/components/RoundTimer';
import type { GameDefinition } from '@/lib/games';
import { useRoundSimulation } from '@/lib/rounds';

interface GameClientProps {
  game: GameDefinition;
}

export function GameClient({ game }: GameClientProps) {
  const { round, history } = useRoundSimulation(game.slug);

  return (
    <div className="game-view">
      <header className="game-view__header">
        <Link href="/games" className="game-view__back">
          ← Каталог игр
        </Link>
        <h1 className="game-view__title">{game.title}</h1>
        <p className="game-view__summary">{game.description}</p>
        <ul className="game-view__tags">
          {game.mechanics.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </header>
      <RoundTimer round={round} />
      <div className="game-view__layout">
        <OutcomeViz game={game} round={round} history={history} />
        <BetSlip game={game} round={round} />
      </div>
    </div>
  );
}
