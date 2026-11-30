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

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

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
  const emailLabel = user.email;
  const barStyle = { width: progress + '%' };

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">Профил</h1>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-4">
        <DisplayNameEditor initialName={user.displayName} />
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{emailLabel}</p>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Посетени места</span>
            <span className="font-semibold">
              {visitedCount} / {totalPlaces}
            </span>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all" style={barStyle} />
          </div>
          {nextBadge ? (
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
              Още {placesLabel(nextBadge.threshold - visitedCount)} до значката „{nextBadge.name}“
              {(() => {
                const prev = BADGES.filter(b => b.threshold <= visitedCount).pop()?.threshold ?? 0;
                const span = nextBadge.threshold - prev;
                const done = visitedCount - prev;
                const pct = span > 0 ? Math.round((done / span) * 100) : 0;
                return pct > 0 ? ` (${pct}%)` : '';
              })()}
            </p>
          ) : null}
          {!nextBadge && visitedCount > 0 ? (
            <p className="text-xs text-green-600 mt-2 font-medium">
              Всички значки отключени! 🎉
            </p>
          ) : null}
        </div>
        <p className="mt-4 text-lg font-semibold">
          Точки: {points}
        </p>
        <Link
          href="/leaderboard"
          className="mt-3 inline-flex text-sm text-primary font-medium"
        >
          Виж класацията →
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-4">
        <h2 className="font-semibold mb-3">Значки</h2>
        <div className="grid grid-cols-2 gap-2">
          {BADGES.map((badge) => {
            const unlocked = visitedCount >= badge.threshold;
            return (
              <div
                key={badge.threshold}
                className={`p-2.5 rounded-xl text-sm ${
                  unlocked
                    ? 'bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100'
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
                    <span className="font-medium text-sm truncate pr-2">
                      {name}
                    </span>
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
