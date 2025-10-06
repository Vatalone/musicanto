import { prisma } from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

export async function GET() {
  const playlists = await prisma.playlist.findmany();
  return NextResponse.json(playlists);
}
