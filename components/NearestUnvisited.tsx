'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Navigation } from 'lucide-react';
import { distanceKm, formatDistanceKm } from '@/lib/geo';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
  region?: string;
};

export default function NearestUnvisited({ places }: { places: Place[] }) {
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'denied'>('idle');

  useEffect(() => {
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
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 }
    );
  }, []);

  const nearest = useMemo(() => {
    if (!userLoc) return [];
    return places
      .filter((p) => !p.visited)
      .map((p) => ({
        ...p,
        distance: distanceKm(userLoc.lat, userLoc.lng, p.lat, p.lng),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5);
  }, [places, userLoc]);

  if (status === 'idle' || status === 'loading') {
    return (
      <section className="glass rounded-2xl p-4 mb-4">
        <h2 className="font-semibold mb-2 flex items-center gap-2">
          <MapPin size={16} className="text-primary" />
          Най-близки несъбрани
        </h2>
        <p className="text-sm text-muted">Определям местоположението...</p>
      </section>
    );
  }

  if (status === 'denied' || nearest.length === 0) {
    return null;
  }

  return (
    <section className="glass rounded-2xl p-4 mb-4" aria-label="Най-близки несъбрани места">
      <h2 className="font-semibold mb-3 flex items-center gap-2">
        <MapPin size={16} className="text-primary" />
        Най-близки несъбрани
      </h2>
      <ul className="space-y-2">
        {nearest.map((p) => {
          const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
          return (
            <li key={p.id} className="flex items-center justify-between gap-2 text-sm">
              <Link href={`/places/${p.id}`} className="flex-1 min-w-0 hover:text-primary">
                <span className="font-medium block truncate">{p.name}</span>
                <span className="text-xs text-muted">
                  {formatDistanceKm(p.distance)}
                  {p.region ? ` · ${p.region}` : ''}
                </span>
              </Link>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-primary shrink-0"
                aria-label={`Навигация до ${p.name}`}
                title="Навигация"
              >
                <Navigation size={16} />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
