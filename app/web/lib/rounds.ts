'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { GameSlug } from './games';
import { generateOutcome, type GameOutcome } from './outcomes';
import { sha256Hex } from './utils';

const toBase64 = (value: string): string => {
  if (typeof window === 'undefined') {
    return Buffer.from(value, 'utf-8').toString('base64');
  }
  return btoa(unescape(encodeURIComponent(value)));
};

export interface RoundState {
  id: string;
  game: GameSlug;
  commitHash: string;
  seed: string;
  nonce: string;
  status: 'PENDING' | 'LOCKED' | 'REVEALED';
  startAt: string;
  lockAt: string;
  settleAt: string;
  remainingSeconds: number;
  reveal?: {
    proof: string;
    outcome: GameOutcome;
  };
}

export interface RoundHistoryEntry {
  id: string;
  outcome: GameOutcome;
  settledAt: string;
}

const ROUND_DURATION = 30;

export function useRoundSimulation(game: GameSlug) {
  const [round, setRound] = useState<RoundState | null>(null);
  const [history, setHistory] = useState<RoundHistoryEntry[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const scheduleRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimers = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (scheduleRef.current) {
      clearTimeout(scheduleRef.current);
      scheduleRef.current = null;
    }
  };

  const handleReveal = useCallback(
    async (snapshot: RoundState) => {
      const outcomeHash = await sha256Hex(`${snapshot.seed}:${snapshot.nonce}:${snapshot.game}:outcome`);
      const outcome = generateOutcome(snapshot.game, outcomeHash);
      const proofPayload = `${snapshot.seed}:${snapshot.nonce}:${snapshot.game}:${snapshot.id}`;
      const proof = toBase64(proofPayload);

      setRound((current) => {
        if (!current || current.id !== snapshot.id) {
          return current;
        }
        return {
          ...current,
          status: 'REVEALED',
          reveal: {
            proof,
            outcome
          }
        };
      });

      setHistory((items) => [{ id: snapshot.id, outcome, settledAt: new Date().toISOString() }, ...items].slice(0, 8));

      scheduleRef.current = setTimeout(() => {
        void startRound();
      }, 4200);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [game]
  );

  const startRound = useCallback(async () => {
    clearTimers();
    const now = Date.now();
    const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${game}-${now}`;
    const seed = (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Math.random()}`).replace(
      /-/g,
      ''
    );
    const nonce = Math.floor(Math.random() * 10_000_000).toString(16);
    const commitHash = await sha256Hex(`${seed}:${nonce}:${game}:${id}`);
    const lockAt = new Date(now + (ROUND_DURATION - 5) * 1000);
    const settleAt = new Date(now + ROUND_DURATION * 1000);

    setRound({
      id,
      game,
      commitHash,
      seed,
      nonce,
      status: 'PENDING',
      startAt: new Date(now).toISOString(),
      lockAt: lockAt.toISOString(),
      settleAt: settleAt.toISOString(),
      remainingSeconds: ROUND_DURATION
    });

    timerRef.current = setInterval(() => {
      setRound((current) => {
        if (!current) {
          return current;
        }
        const nextRemaining = Math.max(current.remainingSeconds - 1, 0);
        let status = current.status;
        if (nextRemaining <= 5 && current.status === 'PENDING') {
          status = 'LOCKED';
        }
        if (nextRemaining === 0 && current.status !== 'REVEALED') {
          setTimeout(() => {
            void handleReveal({ ...current, remainingSeconds: nextRemaining, status });
          }, 120);
        }
        return {
          ...current,
          remainingSeconds: nextRemaining,
          status
        };
      });
    }, 1000);
  }, [game, handleReveal]);

  useEffect(() => {
    void startRound();
    return () => {
      clearTimers();
    };
  }, [startRound]);

  return { round, history, restart: () => void startRound() };
}
