import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;
  const prisma = new PrismaClient();
  try {
    await prisma.$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "displayName" TEXT;`);
    return NextResponse.json({ success: true, message: 'displayName column added' });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
