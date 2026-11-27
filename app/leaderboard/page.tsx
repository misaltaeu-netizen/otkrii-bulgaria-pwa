import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getPoints } from '@/lib/badges';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function LeaderboardPage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const users = await prisma.user.findMany({
    include: {
      visits: true,
    },
    take: 50,
  });

  const ranked = users
    .map((u) => ({
      id: u.id,
      email: u.email,
      visited: u.visits.length,
      points: getPoints(u.visits.length),
    }))
    .sort((a, b) => b.points - a.points)
    .slice(0, 20);

  const myRank = ranked.findIndex((r) => r.id === user.id) + 1;

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
        <Trophy size={24} className="text-amber-500" />
        Класация
      </h1>
      <p className="text-sm text-gray-500 mb-5">
        Топ откриватели на България
        {myRank > 0 && ` · Ти си на ${myRank}-то място`}
      </p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {ranked.length === 0 ? (
          <p className="p-6 text-center text-gray-500">Все още няма посещения</p>
        ) : (
          <ul>
            {ranked.map((r, i) => (
              <li
                key={r.id}
                className={`flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0 ${
                  r.id === user.id ? 'bg-green-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-center font-bold text-gray-400">
                    {i + 1}
                  </span>
                  <span className="font-medium text-sm truncate max-w-[180px]">
                    {r.email.split('@')[0]}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-primary">{r.points} т.</div>
                  <div className="text-xs text-gray-400">{r.visited} места</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        href="/profile"
        className="block mt-6 text-center text-sm text-primary font-medium"
      >
        ← Назад към профила
      </Link>
    </main>
  );
}
