'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Navigation, LocateFixed } from 'lucide-react';
import { distanceKm, formatDistanceKm } from '@/lib/geo';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
  region?: string;
  category?: string;
};

type PlaceWithDistance = Place & { distance: number };

export default function NearestUnvisited({
  places,
  limit = 5,
}: {
  places: Place[];
  limit?: number;
}) {
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'denied'>('idle');

  const unvisited = useMemo(
    () => places.filter((p) => !p.visited && Number.isFinite(p.lat) && Number.isFinite(p.lng)),
    [places]
  );

  function requestLocation() {
    if (!navigator.geolocation) {
      setStatus('denied');
      return;
    }
    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setStatus('ok');
      },
      () => setStatus('denied'),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }

  useEffect(() => {
    // Автоматично опитване при mount – потребителят може да откаже
    requestLocation();
  }, []);

  const nearest: PlaceWithDistance[] = useMemo(() => {
    if (!userLoc || unvisited.length === 0) return [];
    return unvisited
      .map((p) => ({
        ...p,
        distance: distanceKm(userLoc.lat, userLoc.lng, p.lat, p.lng),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
  }, [userLoc, unvisited, limit]);

  if (unvisited.length === 0) {
    return (
      <div className="glass rounded-2xl p-4 mb-4 text-center">
        <p className="text-neon-green font-medium text-sm">Всички места са посетени! 🌟</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-semibold text-sm flex items-center gap-1.5">
          <Navigation size={16} className="text-primary" />
          Най-близки непосетени
        </h2>
        {status !== 'ok' && (
          <button
            type="button"
            onClick={requestLocation}
            disabled={status === 'loading'}
            className="text-xs text-primary inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-white/5"
            aria-label="Определи местоположение"
          >
            <LocateFixed size={14} className={status === 'loading' ? 'animate-pulse' : ''} />
            {status === 'loading' ? 'Търсене…' : 'Моята локация'}
          </button>
        )}
      </div>

      {status === 'denied' && !userLoc && (
        <p className="text-xs text-muted mb-2">
          Разреши достъп до локацията, за да видиш най-близките обекти. Можеш и да разгледаш{' '}
          <Link href="/places" className="underline text-primary">
            списъка
          </Link>
          .
        </p>
      )}

      {status === 'loading' && !userLoc && (
        <p className="text-xs text-muted animate-pulse">Определяме местоположението…</p>
      )}

      {nearest.length > 0 && (
        <ul className="space-y-2">
          {nearest.map((p, idx) => {
            const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
            return (
              <li key={p.id} className="flex items-start gap-2 text-sm">
                <span className="text-muted tabular-nums w-4 shrink-0 pt-0.5">{idx + 1}.</span>
                <div className="min-w-0 flex-1">
                  <Link href={`/places/${p.id}`} className="font-medium hover:text-primary truncate block">
                    {p.name}
                  </Link>
                  <p className="text-xs text-muted flex items-center gap-1 flex-wrap">
                    <MapPin size={11} className="text-primary shrink-0" />
                    <span className="font-medium text-white/90">{formatDistanceKm(p.distance)}</span>
                    {p.region && <span>· {p.region}</span>}
                  </p>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary shrink-0 px-2 py-1 rounded-lg hover:bg-white/5"
                  title="Навигация"
                >
                  Навигация
                </a>
              </li>
            );
          })}
        </ul>
      )}

      {userLoc && nearest.length === 0 && unvisited.length > 0 && (
        <p className="text-xs text-muted">Няма резултати в близост.</p>
      )}
    </div>
  );
}
