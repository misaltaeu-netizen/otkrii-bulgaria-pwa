import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';
import ShareProgress from '@/components/ShareProgress';
import ExportProgress from '@/components/ExportProgress';
import ResetVisitsButton from '@/components/ResetVisitsButton';
import DisplayNameEditor from '@/components/DisplayNameEditor';
import ChangePasswordForm from '@/components/ChangePasswordForm';
import StampBook from '@/components/StampBook';
import { BADGES, getPoints, getNextBadge } from '@/lib/badges';
import { placesLabel } from '@/lib/plural';
import { catalogNames, listAppPlaces } from '@/lib/places';
import { CATEGORY_LABELS } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/api/auth/expired');

  const names = catalogNames();
  const [places, recentVisits, favorites] = await Promise.all([
    listAppPlaces(user.id),
    prisma.visit.findMany({
      where: { userId: user.id, place: { name: { in: names } } },
      include: { place: true },
      orderBy: { visitedAt: 'desc' },
      take: 8,
    }),
    prisma.favorite.findMany({
      where: { userId: user.id },
      include: { place: true },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  // Стабилни nto-* линкове (име -> публичен id)
  const publicIdByName = new Map(places.map((p) => [p.name, p.id]));

  const totalPlaces = places.length;
  const visitedCount = places.filter((p) => p.visited).length;
  const byCategory = new Map<string, { total: number; visited: number }>();
  for (const place of places) {
    const cat = place.category || 'other';
    const entry = byCategory.get(cat) ?? { total: 0, visited: 0 };
    entry.total += 1;
    if (place.visited) entry.visited += 1;
    byCategory.set(cat, entry);
  }
  const categoryStats = Array.from(byCategory.entries()).sort((a, b) =>
    (CATEGORY_LABELS[a[0]] || a[0]).localeCompare(CATEGORY_LABELS[b[0]] || b[0], 'bg')
  );

  const points = getPoints(visitedCount);
  const progress = totalPlaces > 0 ? Math.round((visitedCount / totalPlaces) * 100) : 0;
  const nextBadge = getNextBadge(visitedCount);
  const emailLabel = user.email;
  const barStyle = { width: progress + '%' };
  const bronze = visitedCount >= 25;
  const silver = visitedCount >= 50;
  const gold = visitedCount >= 100;

  return (
    <main className="p-4 max-w-3xl mx-auto">
      <p className="text-sm font-medium text-muted mb-1">Твоята книжка</p>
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
            <div className="mt-2">
              <p className="text-xs text-muted">
                Още {placesLabel(nextBadge.threshold - visitedCount)} до значката „{nextBadge.name}“ {nextBadge.emoji}
              </p>
              {(() => {
                const prev = BADGES.filter((b) => b.threshold <= visitedCount).pop()?.threshold ?? 0;
                const span = nextBadge.threshold - prev;
                const done = visitedCount - prev;
                const pct = span > 0 ? Math.round((done / span) * 100) : 0;
                return (
                  <div className="mt-1">
                    <div className="progress-track h-1.5">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="text-[10px] text-muted text-right mt-0.5">{pct}%</p>
                  </div>
                );
              })()}
            </div>
          ) : null}
          {!nextBadge && visitedCount > 0 ? (
            <p className="text-xs text-neon-green mt-2 font-medium">Всички значки отключени!</p>
          ) : null}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
          <div className={`rounded-xl py-3 min-h-11 ${bronze ? 'stamp-on' : 'glass'}`}>Бронз · 25</div>
          <div className={`rounded-xl py-3 min-h-11 ${silver ? 'stamp-on' : 'glass'}`}>Сребро · 50</div>
          <div className={`rounded-xl py-3 min-h-11 ${gold ? 'stamp-on' : 'glass'}`}>Злато · 100</div>
        </div>
        <p className="mt-4 text-lg font-semibold">
          Точки: <span className="text-primary">{points}</span>
        </p>
        <Link href="/leaderboard" className="mt-3 inline-flex text-sm text-primary font-medium">
          Виж класацията →
        </Link>
      </div>

      <StampBook places={places} />

      {categoryStats.length > 0 && (
        <div className="glass rounded-2xl p-5 mb-4">
          <h2 className="font-semibold mb-3">Прогрес по категории</h2>
          <div className="space-y-3">
            {categoryStats.map(([cat, stats]) => {
              const pct = stats.total > 0 ? Math.round((stats.visited / stats.total) * 100) : 0;
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{CATEGORY_LABELS[cat] || cat}</span>
                    <span className="text-muted">
                      {stats.visited}/{stats.total} · {pct}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {favorites.length > 0 && (
        <div className="glass rounded-2xl p-5 mb-4">
          <h2 className="font-semibold mb-3">Любими места ({favorites.length})</h2>
          <div className="space-y-2">
            {favorites.slice(0, 10).map((fav) => (
              <Link key={fav.id} href={"/places/" + (publicIdByName.get(fav.place.name) || fav.placeId)} className="block text-sm text-primary hover:underline">
                {fav.place.name}
              </Link>
            ))}
            {favorites.length > 10 && <p className="text-xs text-muted">и още {favorites.length - 10}...</p>}
          </div>
        </div>
      )}

      <div className="glass rounded-2xl p-5 mb-4">
        <h2 className="font-semibold mb-3">Значки</h2>
        <div className="grid grid-cols-2 gap-2">
          {BADGES.map((badge) => {
            const unlocked = visitedCount >= badge.threshold;
            return (
              <div
                key={badge.threshold}
                className={`p-2.5 rounded-xl text-sm ${
                  unlocked ? 'border border-[#86efac] bg-[#f0fdf4] text-[#14532d]' : 'glass text-muted'
                }`}
                title={badge.description}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base shrink-0">{unlocked ? badge.emoji : '🔒'}</span>
                  <div className="min-w-0">
                    <div className="font-medium leading-tight">{badge.name}</div>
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
              const dateStr = new Date(v.visitedAt).toLocaleDateString('bg-BG', {
                day: 'numeric',
                month: 'short',
              });
              return (
                <li key={v.id}>
                  <Link href={'/places/' + (publicIdByName.get(v.place.name) || v.place.id)} className="flex justify-between items-center min-h-11 py-2 px-1 rounded-lg">
                    <span className="font-medium text-sm truncate pr-2">{v.place.name}</span>
                    <span className="text-xs text-muted whitespace-nowrap">{dateStr}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <ShareProgress visited={visitedCount} total={totalPlaces} points={points} />
      <ExportProgress
        places={places}
        points={points}
        displayName={user.displayName?.trim() || undefined}
      />
      <div className="mt-6">
        <ChangePasswordForm />
      </div>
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
