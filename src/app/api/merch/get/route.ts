import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const merch = await prisma.merch.findMany();
  return NextResponse.json(merch);
} 