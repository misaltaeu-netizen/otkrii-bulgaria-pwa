import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;
  const prisma = new PrismaClient();
  try {
    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "User" (
        "id" TEXT NOT NULL,
        "email" TEXT NOT NULL,
        "passwordHash" TEXT NOT NULL,
        "displayName" TEXT,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "User_pkey" PRIMARY KEY ("id")
      );
    `);
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");`);
    // Add displayName if missing
    await prisma.$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "displayName" TEXT;`);

    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Session" (
        "id" TEXT NOT NULL,
        "token" TEXT NOT NULL,
        "userId" TEXT NOT NULL,
        "expiresAt" TIMESTAMP(3) NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
      );
    `);
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Session_token_key" ON "Session"("token");`);

    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Place" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "lat" DOUBLE PRECISION NOT NULL,
        "lng" DOUBLE PRECISION NOT NULL,
        "imageUrl" TEXT NOT NULL,
        "category" TEXT NOT NULL DEFAULT 'other',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Place_pkey" PRIMARY KEY ("id")
      );
    `);
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Place_name_key" ON "Place"("name");`);

    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "region" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "practical" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageAuthor" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageLicense" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageSourceUrl" TEXT NOT NULL DEFAULT '';`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "imageIsAi" BOOLEAN NOT NULL DEFAULT false;`);
    await prisma.$executeRawUnsafe(`ALTER TABLE "Place" ADD COLUMN IF NOT EXISTS "wikiUrl" TEXT NOT NULL DEFAULT '';`);

    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Visit" (
        "id" TEXT NOT NULL,
        "userId" TEXT NOT NULL,
        "placeId" TEXT NOT NULL,
        "visitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
      );
    `);
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Visit_userId_placeId_key" ON "Visit"("userId", "placeId");`);

    return NextResponse.json({ success: true, message: 'Таблиците са създадени успешно' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Неуспешно създаване на таблиците' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
