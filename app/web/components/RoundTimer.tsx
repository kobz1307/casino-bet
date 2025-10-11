'use client';

import { useMemo } from 'react';

import type { RoundState } from '@/lib/rounds';
import { compactHash } from '@/lib/utils';

interface RoundTimerProps {
  round: RoundState | null;
}

const STATUS_COPY: Record<RoundState['status'], { label: string; tone: string }> = {
  PENDING: { label: 'Приём ставок открыт', tone: 'timer__status--open' },
  LOCKED: { label: 'Ставки заблокированы', tone: 'timer__status--locked' },
  REVEALED: { label: 'Результат опубликован', tone: 'timer__status--revealed' }
};

const ROUND_DURATION = 30;

export function RoundTimer({ round }: RoundTimerProps) {
  const progress = useMemo(() => {
    if (!round) {
      return 0;
    }
    return ((ROUND_DURATION - round.remainingSeconds) / ROUND_DURATION) * 100;
  }, [round]);

  if (!round) {
    return (
      <section className="timer">
        <div className="timer__placeholder">Инициализация раунда…</div>
      </section>
    );
  }

  const status = STATUS_COPY[round.status];

  return (
    <section className="timer">
      <div className="timer__visual">
        <svg viewBox="0 0 120 120" className="timer__svg" aria-hidden="true">
          <circle cx="60" cy="60" r="54" className="timer__track" />
          <circle
            cx="60"
            cy="60"
            r="54"
            className="timer__progress"
            strokeDasharray={`${Math.round((Math.min(100, Math.max(0, progress)) / 100) * 339)},339`}
          />
          <defs>
            <linearGradient id="timerGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#a86cff" />
              <stop offset="60%" stopColor="#5ad6ff" />
              <stop offset="100%" stopColor="#f6c76c" />
            </linearGradient>
          </defs>
        </svg>
        <div className="timer__label">
          <span className="timer__count">T-{round.remainingSeconds}s</span>
          <span className={`timer__status ${status.tone}`}>{status.label}</span>
        </div>
      </div>
      <div className="timer__meta">
        <p className="timer__meta-row">
          Round #{round.id.slice(-6).toUpperCase()} · Commit {compactHash(round.commitHash)} · Lock{' '}
          {new Date(round.lockAt).toLocaleTimeString('ru-RU')} · Reveal {new Date(round.settleAt).toLocaleTimeString('ru-RU')}
        </p>
        {round.reveal && (
          <div className="timer__reveal">
            <p className="timer__reveal-title">{round.reveal.outcome.label}</p>
            <p className="timer__reveal-sub">{round.reveal.outcome.detail}</p>
          </div>
        )}
      </div>
    </section>
  );
}
