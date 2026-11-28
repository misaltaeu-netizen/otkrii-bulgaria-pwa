import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';


function authorize(req: Request) {
  if (process.env.NODE_ENV !== 'production') return true;
  const secret = process.env.SEED_SECRET;
  if (!secret) return false;
  const url = new URL(req.url);
  return url.searchParams.get('secret') === secret;
}
export async function GET(req: Request) {
  if (!authorize(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const prisma = new PrismaClient();
  try {
    // Create tables manually with raw SQL if they don't exist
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
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err?.message || 'Failed to create tables' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
