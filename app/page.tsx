import { getSession } from '@/lib/auth';
import MapClient from '@/components/MapClient';
import RecommendedPlace from '@/components/RecommendedPlace';
import StampBook from '@/components/StampBook';
import { listAppPlaces } from '@/lib/places';
import { getPoints, getNextBadge } from '@/lib/badges';
import Link from 'next/link';
import { placesLabel } from '@/lib/plural';
import { List, User, Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const user = await getSession();
  const places = await listAppPlaces(user?.id);

  const mapPlaces = places.map((p) => ({
    id: p.id,
    name: p.name,
    lat: p.lat,
    lng: p.lng,
    visited: p.visited,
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
    <main className="p-4 max-w-lg mx-auto fade-up">
      <p className="text-[11px] tracking-[0.22em] uppercase text-primary text-center mb-1">
        100 национални туристически обекта
      </p>
      <h1 className="text-3xl font-black mb-3 text-center neon-title">Открий България</h1>

      {user ? (
        <>
          <p className="text-sm text-muted mb-1 text-center">Здравей, {greetingName}!</p>
          <p className="text-sm mb-2 text-center">
            Печати: <span className="text-neon-green font-semibold">{visitedCount}</span> / {total}
            <span className="text-muted"> · {points} точки</span>
          </p>
          {nextBadge && total > 0 && (
            <p className="text-xs text-primary mb-2 text-center">
              Следваща значка: {nextBadge.name} — още {placesLabel(nextBadge.threshold - visitedCount)}
            </p>
          )}
          {total > 0 && (
            <div className="progress-track mb-3">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}
          <p className="text-center mb-3">
            <Link href="/regions" className="text-sm text-primary font-medium">
              Прогрес по региони →
            </Link>
          </p>
        </>
      ) : (
        <div className="mb-4 glass rounded-2xl px-4 py-3 text-center">
          <p className="text-sm font-medium mb-1">Разглеждаш като гост · {total} печата на картата</p>
          <p className="text-xs text-muted mb-3">
            Влез или се регистрирай, за да събираш печати, да трупаш точки и значки.
          </p>
          <div className="flex gap-2 justify-center">
            <Link href="/login" className="neon-btn px-4 py-2 text-sm">
              Вход
            </Link>
            <Link href="/register" className="neon-btn-ghost px-4 py-2 text-sm">
              Регистрация
            </Link>
          </div>
        </div>
      )}

      {!user && (
        <p className="text-center mb-3">
          <Link href="/regions" className="text-sm text-primary font-medium">
            Разгледай регионите →
          </Link>
        </p>
      )}

      <div className="map-frame h-[52vh] min-h-[340px] w-full mb-3">
        {total === 0 ? (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted text-center px-4">Местата се зареждат. Опитай отново след малко.</p>
          </div>
        ) : (
          <MapClient places={mapPlaces} />
        )}
      </div>
      <p className="text-xs text-muted mb-4 text-center">
        Яркозелен = печат · зелен = без печат · светъл = ти
      </p>

      <StampBook places={places} layout="strip" />

      <RecommendedPlace places={mapPlaces} />

      <div className="flex gap-2 mb-4">
        <Link href="/places" className="neon-btn-ghost flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm">
          <List size={16} />
          Списък
        </Link>
        <Link
          href={user ? '/profile' : '/login?from=/profile'}
          className="neon-btn-ghost flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm"
        >
          <User size={16} />
          Профил
        </Link>
        <Link
          href={user ? '/leaderboard' : '/login?from=/leaderboard'}
          className="neon-btn-ghost flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm"
        >
          <Trophy size={16} />
          Класация
        </Link>
      </div>

      <p className="text-xs text-muted mt-1 text-center">Кликни маркер за детайли · Бутонът горе вдясно намира теб</p>
      <p className="text-[10px] text-muted/80 mt-2 text-center">
        v1.2.0 · <Link href="/about" className="underline">За приложението</Link> ·{' '}
        <a
          href="https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          GitHub
        </a>
      </p>
    </main>
  );
}
