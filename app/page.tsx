import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import MapClient from '@/components/MapClient';
import { getPoints, getNextBadge } from '@/lib/badges';
import Link from 'next/link';
import { List, User, Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const places = await prisma.place.findMany({
    include: {
      visits: { where: { userId: user.id } },
    },
  });

  const mapPlaces = places.map((p) => ({
    id: p.id,
    name: p.name,
    lat: p.lat,
    lng: p.lng,
    visited: p.visits.length > 0,
  }));

  const visitedCount = mapPlaces.filter((p) => p.visited).length;
  const total = places.length;
  const points = getPoints(visitedCount);
  const nextBadge = getNextBadge(visitedCount);
  const progress = total > 0 ? Math.round((visitedCount / total) * 100) : 0;
  const greetingName = user.displayName?.trim() || 'пътешественик';

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1 text-center">Открий България</h1>
      <p className="text-sm text-gray-600 mb-1 text-center">
        Здравей, {greetingName}!
      </p>
      <p className="text-sm text-gray-500 mb-1 text-center">
        Посетени: {visitedCount} / {total} · {points} точки
      </p>
      {nextBadge && total > 0 && (
        <p className="text-xs text-amber-600 mb-2 text-center">
          Следваща значка: {nextBadge.name} ({nextBadge.threshold} места)
        </p>
      )}
      {total > 0 && (
        <div className="h-2 bg-gray-200 rounded-full mb-3 overflow-hidden">
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <p className="text-xs text-gray-400 mb-4 text-center">
        Зелен маркер = посетено · Червен = още не · Син = ти
      </p>

      <div className="flex gap-2 mb-4">
        <Link
          href="/places"
          className="flex-1 flex items-center justify-center gap-1.5 bg-white border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 active:bg-gray-50"
        >
          <List size={16} />
          Списък
        </Link>
        <Link
          href="/profile"
          className="flex-1 flex items-center justify-center gap-1.5 bg-white border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 active:bg-gray-50"
        >
          <User size={16} />
          Профил
        </Link>
        <Link
          href="/leaderboard"
          className="flex-1 flex items-center justify-center gap-1.5 bg-white border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 active:bg-gray-50"
        >
          <Trophy size={16} />
          Класация
        </Link>
      </div>

      <div className="h-[70vh] w-full rounded-xl overflow-hidden shadow">
        {total === 0 ? (
          <div className="h-full flex items-center justify-center bg-gray-50 rounded-xl">
            <p className="text-gray-500 text-center px-4">
              Няма добавени места все още.<br />
              След деплой извикай /api/setup и /api/seed с ?secret=SEED_SECRET, за да заредиш местата.
            </p>
          </div>
        ) : (
          <MapClient places={mapPlaces} />
        )}
      </div>

      <p className="text-xs text-gray-400 mt-3 text-center">
        Кликни маркер за детайли · Бутонът горе вдясно намира теб
      </p>
    </main>
  );
}
