import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const novels = await prisma.novel.findMany();
  return NextResponse.json(novels);
} 