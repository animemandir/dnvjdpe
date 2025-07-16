import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  await prisma.series.delete({ where: { id } });
  return NextResponse.json({ success: true });
} 