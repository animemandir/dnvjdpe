import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const comics = await prisma.comic.findMany();
  return NextResponse.json(comics);
} 