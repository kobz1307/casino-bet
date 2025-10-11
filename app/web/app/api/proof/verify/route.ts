import { NextResponse } from 'next/server';

import { sha256Hex } from '@/lib/utils';

export async function POST(request: Request) {
  const { commit, seed, nonce, game, roundId } = await request.json();
  if (!commit || !seed || !nonce || !game || !roundId) {
    return NextResponse.json({ error: 'Недостаточно параметров' }, { status: 400 });
  }
  const digest = await sha256Hex(`${seed}:${nonce}:${game}:${roundId}`);
  const verified = digest.toLowerCase() === String(commit).toLowerCase();
  return NextResponse.json({ verified, digest });
}
