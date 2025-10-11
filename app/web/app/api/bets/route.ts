import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const payload = await request.json();
  const { roundId, game, stake, selection } = payload;
  if (!roundId || !game || !stake || !selection) {
    return NextResponse.json({ error: 'Некорректные параметры ставки' }, { status: 400 });
  }
  return NextResponse.json({
    message: 'Ставка принята. Статус будет обновлён после reveal.',
    roundId,
    game,
    stake,
    selection,
    status: 'PENDING'
  });
}
