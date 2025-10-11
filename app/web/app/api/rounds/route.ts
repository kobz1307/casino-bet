import { Buffer } from 'node:buffer';

import { NextRequest, NextResponse } from 'next/server';

import { gamesMap, type GameSlug } from '@/lib/games';
import { generateOutcome } from '@/lib/outcomes';
import { sha256Hex } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const game = searchParams.get('game') as GameSlug | null;
  if (!game || !gamesMap[game]) {
    return NextResponse.json({ error: 'Unknown game' }, { status: 400 });
  }

  const now = Date.now();
  const id = `${game}-${now}`;
  const seed = crypto.randomUUID().replace(/-/g, '');
  const nonce = Math.floor(Math.random() * 10_000_000).toString(16);
  const commitHash = await sha256Hex(`${seed}:${nonce}:${game}:${id}`);
  const outcomeHash = await sha256Hex(`${seed}:${nonce}:${game}:outcome`);
  const outcome = generateOutcome(game, outcomeHash);

  return NextResponse.json({
    roundId: id,
    game,
    commit: { hash: commitHash, issuedAt: new Date(now).toISOString() },
    reveal: { seed, proof: Buffer.from(`${seed}:${nonce}:${game}:${id}`).toString('base64') },
    outcome
  });
}
