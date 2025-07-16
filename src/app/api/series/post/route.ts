import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const series = await prisma.series.create({ data });
  return NextResponse.json(series, { status: 201 });
} 