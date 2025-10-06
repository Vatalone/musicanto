import { prisma } from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

export async function GET() {
  const tracks = await prisma.track.findmany();

  return NextResponse.json(tracks);
}
