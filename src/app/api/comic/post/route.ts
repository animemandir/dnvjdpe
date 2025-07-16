import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const comic = await prisma.comic.create({ data });
  return NextResponse.json(comic, { status: 201 });
} 