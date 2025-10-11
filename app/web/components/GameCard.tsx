'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import type { GameDefinition } from '@/lib/games';

interface GameCardProps {
  game: GameDefinition;
}

export function GameCard({ game }: GameCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const gradient = useMemo(() => `linear-gradient(140deg, ${game.palette.join(', ')})`, [game.palette]);

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - bounds.left) / bounds.width - 0.5;
    const yRatio = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ rotateX: -(yRatio * 12), rotateY: xRatio * 12 });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <Link
      href={`/games/${game.slug}`}
      className="game-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div
        className="game-card__inner"
        style={{ transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`, transformStyle: 'preserve-3d' }}
      >
        <div className="game-card__halo" style={{ backgroundImage: gradient }} />
        <div className="game-card__content">
          <span className="game-card__badge">{game.category}</span>
          <h3 className="game-card__title">{game.title}</h3>
          <p className="game-card__tagline">{game.tagline}</p>
        </div>
        <div className="game-card__footer">
          <span className="game-card__cta">Play · FX-{game.shortcode}</span>
          <span className="game-card__chip" style={{ backgroundImage: gradient }} />
        </div>
      </div>
    </Link>
  );
}
