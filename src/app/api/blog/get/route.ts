import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const blogs = await prisma.blog.findMany({ include: { author: true } });
  return NextResponse.json(blogs);
} 