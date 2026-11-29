import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import MapClient from '@/components/MapClient';
import RecommendedPlace from '@/components/RecommendedPlace';
import { getPoints, getNextBadge } from '@/lib/badges';
import Link from 'next/link';
import { placesLabel } from '@/lib/plural';
import { List, User, Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const user = await getSession();

  const places = await prisma.place.findMany({
    include: {
      visits: user ? { where: { userId: user.id } } : { where: { userId: 'none' } },
    },
  });

  const mapPlaces = places.map((p) => ({
    id: p.id,
    name: p.name,
    lat: p.lat,
    lng: p.lng,
    visited: user ? p.visits.length > 0 : false,
    region: p.region,
    category: p.category,
  }));

  const visitedCount = mapPlaces.filter((p) => p.visited).length;
  const total = places.length;
  const points = getPoints(visitedCount);
  const nextBadge = getNextBadge(visitedCount);
  const progress = total > 0 ? Math.round((visitedCount / total) * 100) : 0;
  const greetingName = user?.displayName?.trim() || 'пътешественик';

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1 text-center">Открий България</h1>
      {user ? (
        <>
          <p className="text-sm text-gray-600 mb-1 text-center">
            Здравей, {greetingName}!
          </p>
          <p className="text-sm text-gray-500 mb-1 text-center">
            Посетени: {visitedCount} / {total} · {points} точки
          </p>
          {nextBadge && total > 0 && (
            <p className="text-xs text-amber-600 mb-2 text-center">
              Следваща значка: {nextBadge.name} ({placesLabel(nextBadge.threshold)})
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
        </>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-3 text-center">
          <p className="text-sm text-amber-800 mb-2">
            Разгледай картата и местата без регистрация.
          </p>
          <div className="flex gap-2 justify-center">
            <Link
              href="/register"
              className="bg-primary text-white text-sm font-medium px-4 py-1.5 rounded-lg"
            >
              Регистрирай се
            </Link>
            <Link
              href="/login"
              className="bg-white border border-gray-300 text-sm font-medium px-4 py-1.5 rounded-lg"
            >
              Влез
            </Link>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mb-4 text-center">
        Зелен маркер = посетено · Червен = още не · Син = ти
      </p>

      <RecommendedPlace places={mapPlaces} />

      <div className="flex gap-2 mb-4">
        <Link
          href="/places"
          className="flex-1 flex items-center justify-center gap-1.5 bg-white border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 active:bg-gray-50"
        >
          <List size={16} />
          Списък
        </Link>
        {user ? (
          <>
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
          </>
        ) : (
          <Link
            href="/register"
            className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-white rounded-xl py-2.5 text-sm font-medium active:opacity-90"
          >
            <User size={16} />
            Създай акаунт
          </Link>
        )}
      </div>

      <div className="h-[70vh] w-full rounded-xl overflow-hidden shadow">
        {total === 0 ? (
          <div className="h-full flex items-center justify-center bg-gray-50 rounded-xl">
            <p className="text-gray-500 text-center px-4">
              Местата се зареждат. Опитай отново след малко.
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
