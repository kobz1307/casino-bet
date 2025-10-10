'use client';

 codex/initialize-repository-and-docker-compose-setup-4wouwp
import { useState, type FormEvent } from 'react';

import { useMemo, useState } from 'react';
 main

function sha256Hex(input: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  return crypto.subtle.digest('SHA-256', data).then((buffer) => {
    const bytes = Array.from(new Uint8Array(buffer));
    return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
  });
}

export default function ProofPage() {
  const [serverSeed, setServerSeed] = useState('');
  const [salt, setSalt] = useState('');
  const [hash, setHash] = useState<string | null>(null);
  const disabled = !serverSeed || !salt;

 codex/initialize-repository-and-docker-compose-setup-4wouwp
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
 main
    event.preventDefault();
    const digest = await sha256Hex(`${serverSeed}:${salt}`);
    setHash(digest);
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Proof-of-Fairness</h1>
        <p className="text-[color:var(--muted)]">
          Введите server_seed и salt, опубликованные в /proof API, чтобы сверить commit-хэш. Алгоритм использует SHA-256 от
          конкатенации seed:salt.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-white">Server seed</span>
          <input
            className="rounded-lg border border-[color:var(--line)] bg-transparent px-3 py-2 text-white outline-none focus:border-[color:var(--accent)]"
            value={serverSeed}
            onChange={(event) => setServerSeed(event.target.value.trim())}
            placeholder="hex..."
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-white">Salt</span>
          <input
            className="rounded-lg border border-[color:var(--line)] bg-transparent px-3 py-2 text-white outline-none focus:border-[color:var(--accent)]"
            value={salt}
            onChange={(event) => setSalt(event.target.value.trim())}
            placeholder="hex..."
          />
        </label>
        <button
          type="submit"
          disabled={disabled}
          className="rounded-lg bg-[color:var(--accent)] px-4 py-2 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          Вычислить хэш
        </button>
      </form>
      {hash && (
        <div className="space-y-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6">
          <span className="text-sm text-[color:var(--muted)]">Commit-hash</span>
          <code className="block break-words text-sm text-[color:var(--gold)]">{hash}</code>
        </div>
      )}
    </section>
  );
}
