import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const novel = await prisma.novel.create({ data });
  return NextResponse.json(novel, { status: 201 });
} 