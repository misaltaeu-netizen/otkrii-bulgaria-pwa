import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';
import ShareProgress from '@/components/ShareProgress';
import ResetVisitsButton from '@/components/ResetVisitsButton';
import { BADGES, getPoints, getNextBadge } from '@/lib/badges';
import { placesLabel } from '@/lib/plural';
import DisplayNameEditor from '@/components/DisplayNameEditor';
import { CATEGORY_LABELS } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

  const [totalPlaces, visitedCount, recentVisits, categoryStats] = await Promise.all([
    prisma.place.count(),
    prisma.visit.count({ where: { userId: user.id } }),
    prisma.visit.findMany({
      where: { userId: user.id },
      include: { place: true },
      orderBy: { visitedAt: 'desc' },
      take: 8,
    }),
    prisma.place.groupBy({
      by: ['category'],
      _count: { id: true },
    }),
  ]);

  const visitsByCategory = await prisma.visit.findMany({
    where: { userId: user.id },
    include: { place: { select: { category: true } } },
  });

  const visitedByCat: Record<string, number> = {};
  for (const v of visitsByCategory) {
    const cat = v.place.category || 'other';
    visitedByCat[cat] = (visitedByCat[cat] || 0) + 1;
  }

  const points = getPoints(visitedCount);
  const progress = totalPlaces > 0 ? Math.round((visitedCount / totalPlaces) * 100) : 0;
  const nextBadge = getNextBadge(visitedCount);
  const emailLabel = user.email;
  const barStyle = { width: progress + '%' };

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">Профил</h1>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <DisplayNameEditor initialName={user.displayName || ''} />
            <p className="text-xs text-gray-400 dark:text-slate-500 truncate mt-1">{emailLabel}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-primary">{points}</div>
            <div className="text-xs text-gray-500 dark:text-slate-400">точки</div>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600 dark:text-slate-300">
              Посетени: {visitedCount} / {totalPlaces}
            </span>
            <span className="font-medium">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all" style={barStyle} />
          </div>
        </div>

        {nextBadge && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            Следваща значка: {nextBadge.name} — още {placesLabel(nextBadge.threshold - visitedCount)}
          </p>
        )}
      </div>

      {categoryStats.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-6">
          <h2 className="font-semibold mb-3">Прогрес по категории</h2>
          <div className="space-y-2">
            {categoryStats.map((stat) => {
              const cat = stat.category || 'other';
              const total = stat._count.id;
              const visited = visitedByCat[cat] || 0;
              const pct = total > 0 ? Math.round((visited / total) * 100) : 0;
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-0.5">
                    <span>{CATEGORY_LABELS[cat] || cat}</span>
                    <span className="text-gray-500 dark:text-slate-400">
                      {visited}/{total} · {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-6">
        <h2 className="font-semibold mb-3">Значки</h2>
        <div className="grid grid-cols-2 gap-2">
          {BADGES.map((badge) => {
            const unlocked = visitedCount >= badge.threshold;
            return (
              <div
                key={badge.threshold}
                className={`rounded-lg p-2.5 text-sm ${
                  unlocked
                    ? 'bg-green-50 dark:bg-green-950 border border-green-100 dark:border-green-900'
                    : 'bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 text-gray-400 dark:text-slate-500'
                }`}
                title={badge.description}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base shrink-0">{unlocked ? badge.emoji : '🔒'}</span>
                  <div className="min-w-0">
                    <div className="font-medium leading-tight text-[13px]">{badge.name}</div>
                    <div className="text-xs opacity-75">{placesLabel(badge.threshold)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {visitedCount === 0 ? (
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-3">
            Посети поне едно място, за да отключиш първата значка!
          </p>
        ) : null}
      </div>

      {recentVisits.length > 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-6">
          <h2 className="font-semibold mb-3">Последни посещения</h2>
          <ul className="space-y-2">
            {recentVisits.map((v) => {
              const name = v.place.name;
              const href = '/places/' + v.place.id;
              const dateStr = new Date(v.visitedAt).toLocaleDateString('bg-BG', {
                day: 'numeric',
                month: 'short',
              });
              return (
                <li key={v.id}>
                  <Link
                    href={href}
                    className="flex justify-between items-center py-2 px-1 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 active:bg-gray-100 dark:active:bg-slate-600"
                  >
                    <span className="font-medium text-sm truncate pr-2">{name}</span>
                    <span className="text-xs text-gray-400 dark:text-slate-500 whitespace-nowrap">
                      {dateStr}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <ShareProgress visited={visitedCount} total={totalPlaces} points={points} />
      <ResetVisitsButton />
      <div className="mt-6 text-center">
        <Link href="/regions" className="text-sm text-primary font-medium hover:underline block mb-2">
          Прогрес по региони
        </Link>
        <Link href="/about" className="text-sm text-gray-500 dark:text-slate-400 hover:text-primary">
          За приложението
        </Link>
      </div>
      <LogoutButton />
    </main>
  );
}
