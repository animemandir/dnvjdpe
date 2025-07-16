import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const series = await prisma.series.findMany();
  return NextResponse.json(series);
} 