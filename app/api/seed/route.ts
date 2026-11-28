import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';
import { upsertCatalog } from '@/lib/catalog';

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;

  const prisma = new PrismaClient();
  try {
    const result = await upsertCatalog(prisma);
    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    console.error('Seed error:', err);
    return NextResponse.json({ error: 'Неуспешен seed' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
