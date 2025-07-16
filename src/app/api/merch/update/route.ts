import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(req: NextRequest) {
  const data = await req.json();
  const { id, ...updateData } = data;
  const merch = await prisma.merch.update({ where: { id }, data: updateData });
  return NextResponse.json(merch);
} 