import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getPoints } from '@/lib/badges';
import Link from 'next/link';
import { placesLabel } from '@/lib/plural';
import { Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function LeaderboardPage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      displayName: true,
      _count: { select: { visits: true } },
    },
    orderBy: { visits: { _count: 'desc' } },
    take: 50,
  });

  const ranked = users
    .map((u) => ({
      id: u.id,
      email: u.email,
      displayName: u.displayName,
      visited: u._count.visits,
      points: getPoints(u._count.visits),
    }))
    .filter((u) => u.visited > 0)
    .slice(0, 20);

  const myIndex = ranked.findIndex((r) => r.id === user.id);
  const myRank = myIndex >= 0 ? myIndex + 1 : 0;
  const myVisited = await prisma.visit.count({ where: { userId: user.id } });
  const myPoints = getPoints(myVisited);

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
        <Trophy size={24} className="text-amber-500" />
        Класация
      </h1>
      <p className="text-sm text-gray-500 mb-4">
        Топ откриватели на България
      </p>

      <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-5">
        <p className="text-sm text-gray-600">Твоята позиция</p>
        <p className="text-lg font-bold text-primary">
          {myRank > 0 ? `#${myRank}` : 'без класиране'} · {myPoints} т. · {placesLabel(myVisited)}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {ranked.length === 0 ? (
          <p className="p-6 text-center text-gray-500">
            Все още няма посещения. Бъди първият!
          </p>
        ) : (
          <ul>
            {ranked.map((r, i) => {
              const medal =
                i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : null;
              return (
                <li
                  key={r.id}
                  className={`flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0 ${
                    r.id === user.id ? 'bg-green-50' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 text-center font-bold text-gray-400 shrink-0">
                      {medal ?? i + 1}
                    </span>
                    <span
                      className={`font-medium text-sm truncate ${
                        r.id === user.id ? 'text-primary' : ''
                      }`}
                    >
                      {r.id === user.id
                        ? 'Ти'
                        : (r.displayName?.trim() || maskEmail(r.email))}
                    </span>
                  </div>
                  <div className="text-right shrink-0 pl-2">
                    <div className="font-semibold text-primary">{r.points} т.</div>
                    <div className="text-xs text-gray-400">{placesLabel(r.visited)}</div>
                  </div>
                </li>
              );
            })}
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

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  const visible = local.slice(0, Math.min(3, local.length));
  return `${visible}***@${domain}`;
}
