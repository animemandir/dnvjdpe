import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const movie = await prisma.movie.create({ data });
  return NextResponse.json(movie, { status: 201 });
} 