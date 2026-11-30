import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import MapClient from '@/components/MapClient';
import RecommendedPlace from '@/components/RecommendedPlace';
import { getPoints, getNextBadge } from '@/lib/badges';
import Link from 'next/link';
import { placesLabel } from '@/lib/plural';
import { List, User, Trophy, Shuffle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const user = await getSession();

  const places = await prisma.place.findMany({
    include: user
      ? { visits: { where: { userId: user.id } } }
      : undefined,
  });

  const mapPlaces = places.map((p) => ({
    id: p.id,
    name: p.name,
    lat: p.lat,
    lng: p.lng,
    visited: user ? ((p as { visits?: unknown[] }).visits?.length ?? 0) > 0 : false,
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
          <p className="text-sm text-gray-600 dark:text-slate-300 mb-1 text-center">
            Здравей, {greetingName}!
          </p>
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-1 text-center">
            Посетени: {visitedCount} / {total} · {points} точки
          </p>
          {nextBadge && total > 0 && (
            <p className="text-xs text-amber-600 mb-2 text-center">
              Следваща значка: {nextBadge.name} — още {placesLabel(nextBadge.threshold - visitedCount)}
            </p>
          )}
          {total > 0 && (
            <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full mb-3 overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          <p className="text-center mb-3">
            <Link href="/regions" className="text-sm text-primary font-medium hover:underline">
              Прогрес по региони →
            </Link>
          </p>
          <p className="text-xs text-gray-400 mb-4 text-center">
            Зелен маркер = посетено · Червен = още не · Син = ти
          </p>
        </>
      ) : (
        <div className="mb-4 rounded-xl border border-green-100 dark:border-green-900 bg-green-50 dark:bg-green-950 px-4 py-3 text-center">
          <p className="text-sm text-green-900 font-medium mb-1">
            Разглеждаш като гост · {total} места на картата
          </p>
          <p className="text-xs text-green-800 mb-3">
            Влез или се регистрирай, за да отбелязваш посещения, да трупаш точки и значки.
          </p>
          <div className="flex gap-2 justify-center">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium active:opacity-90"
            >
              Вход
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg border border-green-300 bg-white text-green-800 text-sm font-medium active:bg-green-50"
            >
              Регистрация
            </Link>
          </div>
        </div>
      )}

      {!user && (
        <p className="text-center mb-3">
          <Link href="/regions" className="text-sm text-primary font-medium hover:underline">
            Разгледай регионите →
          </Link>
        </p>
      )}

      <RecommendedPlace places={mapPlaces} />

      <div className="flex gap-2 mb-4">
        <Link
          href="/places"
          className="flex-1 flex items-center justify-center gap-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-medium text-gray-700 dark:text-slate-200 active:bg-gray-50 dark:active:bg-slate-700"
        >
          <List size={16} />
          Списък
        </Link>
        <Link
          href={user ? '/profile' : '/login?from=/profile'}
          className="flex-1 flex items-center justify-center gap-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-medium text-gray-700 dark:text-slate-200 active:bg-gray-50 dark:active:bg-slate-700"
        >
          <User size={16} />
          Профил
        </Link>
        <Link
          href={user ? '/leaderboard' : '/login?from=/leaderboard'}
          className="flex-1 flex items-center justify-center gap-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-2.5 text-sm font-medium text-gray-700 dark:text-slate-200 active:bg-gray-50 dark:active:bg-slate-700"
        >
          <Trophy size={16} />
          Класация
        </Link>
      </div>
      <p className="text-center mb-4">
        <Link href="/places" className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline">
          <Shuffle size={14} /> Случайно място
        </Link>
      </p>

      <div className="h-[70vh] w-full rounded-xl overflow-hidden shadow">
        {total === 0 ? (
          <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-xl">
            <p className="text-gray-500 dark:text-slate-400 text-center px-4">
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
      <p className="text-[10px] text-gray-300 mt-1 text-center">
        v1.1.27 · <Link href="/about" className="underline">За приложението</Link> · <a href="https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa" target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
      </p>
    </main>
  );
}
