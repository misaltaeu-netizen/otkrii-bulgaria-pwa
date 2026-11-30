import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';
import ShareProgress from '@/components/ShareProgress';
import ResetVisitsButton from '@/components/ResetVisitsButton';
import DisplayNameEditor from '@/components/DisplayNameEditor';
import StampBook from '@/components/StampBook';
import { BADGES, getPoints, getNextBadge } from '@/lib/badges';
import { placesLabel } from '@/lib/plural';
import { catalogNames, listAppPlaces } from '@/lib/places';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

  const names = catalogNames();
  const [places, recentVisits] = await Promise.all([
    listAppPlaces(user.id),
    prisma.visit.findMany({
      where: { userId: user.id, place: { name: { in: names } } },
      include: { place: true },
      orderBy: { visitedAt: 'desc' },
      take: 8,
    }),
  ]);

  const totalPlaces = places.length;
  const visitedCount = places.filter((p) => p.visited).length;
  const points = getPoints(visitedCount);
  const progress = totalPlaces > 0 ? Math.round((visitedCount / totalPlaces) * 100) : 0;
  const nextBadge = getNextBadge(visitedCount);
  const emailLabel = user.email;
  const barStyle = { width: progress + '%' };
  const bronze = visitedCount >= 25;
  const silver = visitedCount >= 50;
  const gold = visitedCount >= 100;

  return (
    <main className="p-4 max-w-lg mx-auto fade-up">
      <p className="text-[11px] tracking-[0.18em] uppercase text-primary mb-1">Твоята книжка</p>
      <h1 className="text-2xl font-black mb-5 neon-title">Профил</h1>

      <div className="glass rounded-2xl p-5 mb-4">
        <DisplayNameEditor initialName={user.displayName} />
        <p className="text-xs text-muted mt-1">{emailLabel}</p>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Събрани печати</span>
            <span className="font-semibold text-neon-green">
              {visitedCount} / {totalPlaces}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={barStyle} />
          </div>
          {nextBadge ? (
            <p className="text-xs text-muted mt-2">
              Още {placesLabel(nextBadge.threshold - visitedCount)} до значката „{nextBadge.name}“
              {(() => {
                const prev = BADGES.filter((b) => b.threshold <= visitedCount).pop()?.threshold ?? 0;
                const span = nextBadge.threshold - prev;
                const done = visitedCount - prev;
                const pct = span > 0 ? Math.round((done / span) * 100) : 0;
                return pct > 0 ? ` (${pct}%)` : '';
              })()}
            </p>
          ) : null}
          {!nextBadge && visitedCount > 0 ? (
            <p className="text-xs text-neon-green mt-2 font-medium">Всички значки отключени!</p>
          ) : null}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className={`rounded-xl py-2 ${bronze ? 'stamp-on' : 'glass'}`}>Бронз · 25</div>
          <div className={`rounded-xl py-2 ${silver ? 'stamp-on' : 'glass'}`}>Сребро · 50</div>
          <div className={`rounded-xl py-2 ${gold ? 'stamp-on' : 'glass'}`}>Злато · 100</div>
        </div>
        <p className="mt-4 text-lg font-semibold">
          Точки: <span className="text-primary">{points}</span>
        </p>
        <Link href="/leaderboard" className="mt-3 inline-flex text-sm text-primary font-medium">
          Виж класацията →
        </Link>
      </div>

      <StampBook places={places} />

      <div className="glass rounded-2xl p-5 mb-4">
        <h2 className="font-semibold mb-3">Значки</h2>
        <div className="grid grid-cols-2 gap-2">
          {BADGES.map((badge) => {
            const unlocked = visitedCount >= badge.threshold;
            return (
              <div
                key={badge.threshold}
                className={`p-2.5 rounded-xl text-sm ${
                  unlocked ? 'border border-neon-green/50 bg-neon-green/10 text-neon-green' : 'glass text-muted'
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
          <p className="text-sm text-muted mt-3">Събери поне един печат, за да отключиш първата значка!</p>
        ) : null}
      </div>

      {recentVisits.length > 0 ? (
        <div className="glass rounded-2xl p-5 mb-6">
          <h2 className="font-semibold mb-3">Последни печати</h2>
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
                  <Link href={href} className="flex justify-between items-center py-2 px-1 rounded-lg active:bg-white/5">
                    <span className="font-medium text-sm truncate pr-2">{name}</span>
                    <span className="text-xs text-muted whitespace-nowrap">{dateStr}</span>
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
        <Link href="/regions" className="text-sm text-primary font-medium block mb-2">
          Прогрес по региони
        </Link>
        <Link href="/about" className="text-sm text-muted">
          За приложението
        </Link>
      </div>
      <LogoutButton />
    </main>
  );
}
