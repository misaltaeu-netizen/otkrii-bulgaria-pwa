'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { MapPin, Shuffle, Navigation, Compass } from 'lucide-react';
import { distanceKm, formatDistanceKm } from '@/lib/geo';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
  category?: string;
  region?: string;
};

export default function RecommendedPlace({ places }: { places: Place[] }) {
  const [recommended, setRecommended] = useState<(Place & { distance?: number }) | null>(null);
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locStatus, setLocStatus] = useState<'pending' | 'ok' | 'denied'>('pending');

  const unvisited = places.filter((p) => !p.visited);

  const pickNearest = useCallback(
    (lat: number, lng: number) => {
      if (unvisited.length === 0) {
        setRecommended(null);
        return;
      }
      let best: (Place & { distance: number }) | null = null;
      for (const p of unvisited) {
        const d = distanceKm(lat, lng, p.lat, p.lng);
        if (!best || d < best.distance) best = { ...p, distance: d };
      }
      setRecommended(best);
    },
    [unvisited]
  );

  const pickRandom = useCallback(() => {
    if (unvisited.length === 0) {
      setRecommended(null);
      return;
    }
    if (userLoc) {
      const ranked = unvisited
        .map((p) => ({ ...p, distance: distanceKm(userLoc.lat, userLoc.lng, p.lat, p.lng) }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, Math.min(10, unvisited.length));
      const pick = ranked[Math.floor(Math.random() * ranked.length)];
      setRecommended(pick);
    } else {
      const pick = unvisited[Math.floor(Math.random() * unvisited.length)];
      setRecommended({ ...pick });
    }
  }, [unvisited, userLoc]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocStatus('denied');
      pickRandom();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLoc(loc);
        setLocStatus('ok');
        pickNearest(loc.lat, loc.lng);
      },
      () => {
        setLocStatus('denied');
        pickRandom();
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (unvisited.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-center">
        <p className="text-green-800 font-medium">Браво! Посетил си всички места! 🎉</p>
      </div>
    );
  }

  if (!recommended) {
    return (
      <div className="bg-gray-50 rounded-xl p-4 mb-4 text-center text-sm text-gray-500 animate-pulse">
        Зареждаме предложение...
      </div>
    );
  }

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${recommended.lat},${recommended.lng}`;

  return (
    <div className="bg-white border border-primary/15 rounded-xl p-4 mb-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1 flex items-center gap-1">
            <Compass size={12} />
            {userLoc ? 'Най-близо до теб' : 'Предложение'}
          </p>
          <Link href={`/places/${recommended.id}`} className="block group">
            <h3 className="font-semibold text-gray-900 group-active:text-primary truncate">
              {recommended.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5 flex-wrap">
            <MapPin size={12} className="shrink-0 text-primary" />
            {typeof recommended.distance === 'number' && (
              <span className="font-medium text-gray-800">
                {formatDistanceKm(recommended.distance)}
              </span>
            )}
            {recommended.region && (
              <span>
                {typeof recommended.distance === 'number' ? ' · ' : ''}
                {recommended.region}
              </span>
            )}
          </p>
        </div>
        <button
          onClick={pickRandom}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 shrink-0"
          aria-label="Друго предложение"
          title="Друго предложение"
        >
          <Shuffle size={18} />
        </button>
      </div>
      <div className="flex gap-2 mt-3">
        <Link
          href={`/places/${recommended.id}`}
          className="flex-1 text-center bg-primary text-white rounded-lg py-2 text-sm font-medium active:opacity-90"
        >
          Виж детайли
        </Link>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 px-3 text-sm font-medium border border-gray-200 rounded-lg active:bg-gray-50"
        >
          <Navigation size={14} />
          Навигация
        </a>
      </div>
      {locStatus === 'denied' && (
        <p className="text-[11px] text-gray-400 mt-2">
          Разреши местоположението за по-точни предложения и за „Бях тук“.
        </p>
      )}
    </div>
  );
}
