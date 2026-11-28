import { NextResponse } from 'next/server';
import { execSync } from 'child_process';

export async function GET() {
  try {
    // This will create the tables if they don't exist
    execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });
    return NextResponse.json({ success: true, message: 'Таблиците са създадени' });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed' }, { status: 500 });
  }
}
