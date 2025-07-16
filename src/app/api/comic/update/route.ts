import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(req: NextRequest) {
  const data = await req.json();
  const { id, ...updateData } = data;
  const comic = await prisma.comic.update({ where: { id }, data: updateData });
  return NextResponse.json(comic);
} 