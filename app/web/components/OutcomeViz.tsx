'use client';

import { useMemo } from 'react';

import type { GameDefinition } from '@/lib/games';
import type { RoundHistoryEntry, RoundState } from '@/lib/rounds';
import { compactHash } from '@/lib/utils';

interface OutcomeVizProps {
  game: GameDefinition;
  round: RoundState | null;
  history: RoundHistoryEntry[];
}

export function OutcomeViz({ game, round, history }: OutcomeVizProps) {
  const visual = useMemo(() => renderVisual(game.slug, round), [game.slug, round]);

  return (
    <section className="outcome">
      <header className="outcome__header">
        <span className="outcome__eyebrow">Live round</span>
        <h2 className="outcome__title">{game.title}</h2>
        <p className="outcome__lead">{game.description}</p>
      </header>

      <div className="outcome__stage">{visual}</div>

      <div className="outcome__grid">
        <article className="outcome__panel">
          <h3 className="outcome__panel-title">Commit</h3>
          <p className="outcome__mono">{round ? compactHash(round.commitHash, 10) : '—'}</p>
          <p className="outcome__note">hash(seed:nonce:game:roundId)</p>
        </article>
        <article className="outcome__panel">
          <h3 className="outcome__panel-title">Reveal</h3>
          {round?.reveal ? (
            <div className="outcome__reveal">
              <span className="outcome__mono">{round.seed}</span>
              <span className="outcome__mono">nonce:{round.nonce}</span>
              <span className="outcome__mono outcome__mono--small">{round.reveal.proof}</span>
            </div>
          ) : (
            <p className="outcome__note">Ожидаем раскрытия seed.</p>
          )}
        </article>
      </div>

      <section className="outcome__history">
        <div className="outcome__history-head">
          <h3 className="outcome__panel-title">История исходов</h3>
          <span className="outcome__note">Последние {history.length}</span>
        </div>
        {history.length === 0 ? (
          <p className="outcome__note">История появится после первых раундов.</p>
        ) : (
          <ul className="outcome__history-list">
            {history.map((item) => (
              <li key={item.id} className="outcome__history-item">
                <span className="outcome__note">#{item.id.slice(-6).toUpperCase()}</span>
                <strong>{item.outcome.label}</strong>
                <span>{item.outcome.detail}</span>
                <time dateTime={item.settledAt}>{new Date(item.settledAt).toLocaleTimeString('ru-RU')}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}

function renderVisual(slug: GameDefinition['slug'], round: RoundState | null) {
  const outcome = round?.reveal?.outcome;
  switch (slug) {
    case 'roulette':
      return (
        <div className="viz viz--roulette">
          <div className="viz__wheel">
            <div className="viz__ring" />
            <div className="viz__ring viz__ring--inner" />
            <span className="viz__number">{outcome?.numeric ?? '∞'}</span>
          </div>
        </div>
      );
    case 'coin':
      return (
        <div className="viz viz--coin">
          <span>{outcome?.label ?? 'Flip'}</span>
        </div>
      );
    case 'crash':
      return (
        <div className="viz viz--crash">
          <div className="viz__bar">
            <div
              className="viz__bar-fill"
              style={{ width: `${Math.min(100, (Number(outcome?.multiplier ?? 1) / 8) * 100)}%` }}
            />
          </div>
          <strong className="viz__value">x{outcome?.multiplier?.toFixed(2) ?? '1.00'}</strong>
        </div>
      );
    case 'tower':
      return (
        <div className="viz viz--tower">
          {Array.from({ length: 8 }).map((_, index) => {
            const active = outcome ? index < (outcome.numeric ?? 0) : index < 3;
            return (
              <span
                key={index}
                className={`viz__block ${active ? 'viz__block--active' : ''}`}
                style={{ height: `${28 + index * 12}px` }}
              />
            );
          })}
        </div>
      );
    case 'dice': {
      const die1 = Number(outcome?.payload?.die1 ?? 3);
      const die2 = Number(outcome?.payload?.die2 ?? 4);
      return (
        <div className="viz viz--dice">
          {[die1, die2].map((value, idx) => (
            <div key={idx} className="viz__die">
              {renderPips(value)}
            </div>
          ))}
        </div>
      );
    }
    default:
      return (
        <div className="viz viz--default">
          <p className="viz__label">{outcome?.label ?? 'Ожидание исхода'}</p>
          <p className="viz__text">{outcome?.detail ?? 'Анимация появится после reveal'}</p>
        </div>
      );
  }
}

function renderPips(value: number) {
  const patterns: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };
  const active = patterns[Math.max(1, Math.min(6, value))];
  return Array.from({ length: 9 }).map((_, index) => (
    <span key={index} className={`viz__pip ${active.includes(index) ? 'viz__pip--on' : ''}`} />
  ));
}
