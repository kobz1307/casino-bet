import { NextResponse } from 'next/server';

import { games } from '@/lib/games';

export async function GET() {
  return NextResponse.json(games);
}
