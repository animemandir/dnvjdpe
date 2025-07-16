import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const merch = await prisma.merch.create({ data });
  return NextResponse.json(merch, { status: 201 });
} 