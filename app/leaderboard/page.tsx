import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getPoints } from '@/lib/badges';
import Link from 'next/link';
import { placesLabel } from '@/lib/plural';
import { Trophy } from 'lucide-react';
import { catalogNames } from '@/lib/places';

export const dynamic = 'force-dynamic';

export default async function LeaderboardPage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

  const names = catalogNames();
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      displayName: true,
      visits: {
        where: { place: { name: { in: names } } },
        select: { id: true },
      },
    },
  });

  const ranked = users
    .map((u) => ({
      id: u.id,
      email: u.email,
      displayName: u.displayName,
      visited: u.visits.length,
      points: getPoints(u.visits.length),
    }))
    .filter((u) => u.visited > 0)
    .sort((a, b) => b.visited - a.visited || a.id.localeCompare(b.id))
    .slice(0, 20);

  const myIndex = ranked.findIndex((r) => r.id === user.id);
  const myRank = myIndex >= 0 ? myIndex + 1 : 0;
  const me = users.find((u) => u.id === user.id);
  const myVisited = me?.visits.length ?? 0;
  const myPoints = getPoints(myVisited);

  return (
    <main className="p-4 max-w-3xl mx-auto fade-up">
      <h1 className="text-2xl font-black mb-1 flex items-center gap-2 neon-title">
        <Trophy size={24} className="text-neon-green" />
        Класация
      </h1>
      <p className="text-sm text-muted mb-4">Топ събирачи на печати</p>

      <div className="glass rounded-2xl p-4 mb-5">
        <p className="text-sm text-muted">Твоята позиция</p>
        <p className="text-lg font-bold text-primary">
          {myRank > 0 ? `#${myRank}` : 'без класиране'} · {myPoints} т. · {placesLabel(myVisited)}
        </p>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        {ranked.length === 0 ? (
          <p className="p-6 text-center text-muted">Все още няма събрани печати. Бъди първият!</p>
        ) : (
          <ul>
            {ranked.map((r, i) => {
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : null;
              return (
                <li
                  key={r.id}
                  className={`flex items-center justify-between px-4 py-3 border-b border-white/5 last:border-0 ${
                    r.id === user.id ? 'bg-neon-green/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 text-center font-bold text-muted shrink-0">{medal ?? i + 1}</span>
                    <span className={`font-medium text-sm truncate ${r.id === user.id ? 'text-neon-green' : ''}`}>
                      {r.id === user.id ? 'Ти' : r.displayName?.trim() || maskEmail(r.email)}
                    </span>
                  </div>
                  <div className="text-right shrink-0 pl-2">
                    <div className="font-semibold text-primary">{r.points} т.</div>
                    <div className="text-xs text-muted">{placesLabel(r.visited)}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Link href="/profile" className="block mt-6 text-center text-sm text-primary font-medium">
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
