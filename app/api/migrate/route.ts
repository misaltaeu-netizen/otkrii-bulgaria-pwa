import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;
  const prisma = new PrismaClient();
  try {
    await prisma.$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "displayName" TEXT;`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "region" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "practical" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageAuthor" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageLicense" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageSourceUrl" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageIsAi" BOOLEAN NOT NULL DEFAULT false;`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "wikiUrl" TEXT NOT NULL DEFAULT '';`);
    return NextResponse.json({ success: true, message: 'Липсващите колони са добавени' });
  } catch (err) {
    console.error('Migrate error:', err);
    return NextResponse.json({ error: 'Неуспешна миграция' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
