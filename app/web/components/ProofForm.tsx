'use client';

import { useState } from 'react';

import { sha256Hex } from '@/lib/utils';

interface ProofFormProps {
  className?: string;
}

export function ProofForm({ className }: ProofFormProps) {
  const [commit, setCommit] = useState('');
  const [seed, setSeed] = useState('');
  const [nonce, setNonce] = useState('');
  const [game, setGame] = useState('');
  const [roundId, setRoundId] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [computedHash, setComputedHash] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!commit || !seed || !nonce || !game || !roundId) {
      setStatus('error');
      setMessage('Заполните все поля для проверки.');
      return;
    }
    setStatus('loading');
    setMessage('Проверяем данные…');
    setComputedHash(null);

    const normalizedCommit = commit.trim().toLowerCase();
    const payload = { commit: normalizedCommit, seed, nonce, game, roundId };

    let digest = '';
    let verified = false;
    let verificationSource: 'server' | 'local' = 'server';
    let serverError: Error | null = null;

    try {
      const response = await fetch('/api/proof/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        cache: 'no-store'
      });
      const data = (await response.json()) as { verified?: boolean; digest?: string; error?: string };
      if (!response.ok) {
        throw new Error(data?.error ?? 'Не удалось выполнить серверную проверку.');
      }
      digest = String(data?.digest ?? '');
      verified = Boolean(data?.verified);
    } catch (error) {
      verificationSource = 'local';
      serverError = error instanceof Error ? error : new Error('Неизвестная ошибка сервера.');
      digest = await sha256Hex(`${seed}:${nonce}:${game}:${roundId}`);
      verified = digest.toLowerCase() === normalizedCommit;
    }

    setComputedHash(digest);

    if (verified) {
      setStatus('success');
      setMessage(
        verificationSource === 'server'
          ? 'Сервер подтвердил хэш — данные совпадают.'
          : 'Серверная проверка недоступна. Локальный SHA-256 совпал с commit-хэшем.'
      );
    } else {
      setStatus('error');
      const baseMessage =
        verificationSource === 'server'
          ? 'Серверная проверка выявила расхождение. Проверьте seed, nonce, игру и идентификатор раунда.'
          : 'Локальная проверка (сервер недоступен) показала расхождение. Убедитесь, что все значения введены верно.';
      setMessage(serverError ? `${baseMessage} (${serverError.message})` : baseMessage);
    }
  };

  const isLoading = status === 'loading';

  return (
    <form className={`proof ${className ?? ''}`} onSubmit={handleSubmit}>
      <h2 className="proof__title">Проверка commit → reveal</h2>
      <p className="proof__lead">
        Вставьте данные раунда и убедитесь, что commit-хэш совпадает с вычисленным SHA-256 от seed:nonce:game:roundId.
      </p>
      <label className="proof__field">
        <span>Commit hash</span>
        <input value={commit} onChange={(event) => setCommit(event.target.value)} placeholder="0x..." />
      </label>
      <label className="proof__field">
        <span>Seed</span>
        <input value={seed} onChange={(event) => setSeed(event.target.value)} placeholder="seed" />
      </label>
      <label className="proof__field">
        <span>Nonce</span>
        <input value={nonce} onChange={(event) => setNonce(event.target.value)} placeholder="nonce" />
      </label>
      <label className="proof__field">
        <span>Game slug</span>
        <input value={game} onChange={(event) => setGame(event.target.value)} placeholder="roulette" />
      </label>
      <label className="proof__field">
        <span>Round id</span>
        <input value={roundId} onChange={(event) => setRoundId(event.target.value)} placeholder="uuid" />
      </label>
      <button type="submit" className="proof__submit" disabled={isLoading}>
        {isLoading ? 'Проверяем…' : 'Verify hash'}
      </button>
      {status !== 'idle' && <p className={`proof__status proof__status--${status}`}>{message}</p>}
      {computedHash && (
        <p className="proof__digest">
          Вычисленный SHA-256: <code>{computedHash}</code>
        </p>
      )}
    </form>
  );
}
