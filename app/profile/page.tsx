import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';
import { BADGE_THRESHOLDS, getPoints, getNextBadge } from '@/lib/badges';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const [totalPlaces, visitedCount, recentVisits] = await Promise.all([
    prisma.place.count(),
    prisma.visit.count({ where: { userId: user.id } }),
    prisma.visit.findMany({
      where: { userId: user.id },
      include: { place: true },
      orderBy: { visitedAt: 'desc' },
      take: 8,
    }),
  ]);

  const points = getPoints(visitedCount);
  const progress = totalPlaces > 0 ? Math.round((visitedCount / totalPlaces) * 100) : 0;
  const nextBadge = getNextBadge(visitedCount);

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">Профил</h1>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-4">
        <p className="text-sm text-gray-500">{user.email}</p>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Посетени места</span>
            <span className="font-semibold">
              {visitedCount} / {totalPlaces}
            </span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          {nextBadge && (
            <p className="text-xs text-gray-500 mt-2">
              Още {nextBadge - visitedCount} места до следващата значка
            </p>
          )}
          {!nextBadge && visitedCount > 0 && (
            <p className="text-xs text-green-600 mt-2 font-medium">Всички значки отключени! 🎉</p>
          )}
        </div>
        <p className="mt-4 text-lg font-semibold">Точки: {points}</p>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-4">
        <h2 className="font-semibold mb-3">Значки</h2>
        <div className="flex flex-wrap gap-2">
          {BADGE_THRESHOLDS.map((threshold) => {
            const unlocked = visitedCount >= threshold;
            return (
              <div
                key={threshold}
                className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                  unlocked
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {unlocked ? '🏆' : '🔒'} {threshold} места
              </div>
            );
          })}
        </div>
        {visitedCount === 0 && (
          <p className="text-sm text-gray-500 mt-3">
            Посети поне едно място, за да отключиш първата значка!
          </p>
        )}
      </div>

      {recentVisits.length > 0 && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
          <h2 className="font-semibold mb-3">Последни посещения</h2>
          <ul className="space-y-2">
            {recentVisits.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/places/${v.place.id}`}
                  className="flex justify-between items-center py-2 px-1 rounded-lg hover:bg-gray-50 active:bg-gray-100"
                >
                  <span className="font-medium text-sm truncate pr-2">{v.place.name}</span>
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    {new Date(v.visitedAt).toLocaleDateString('bg-BG', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <LogoutButton />
    </main>
  );
}
