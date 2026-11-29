'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Shuffle } from 'lucide-react';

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
  const [recommended, setRecommended] = useState<Place | null>(null);
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);

  const unvisited = places.filter((p) => !p.visited);

  useEffect(() => {
    if (unvisited.length === 0) return;

    // Try to get location for nearest
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLoc(loc);
          const nearest = unvisited.reduce((best, p) => {
            const d1 = Math.hypot(p.lat - loc.lat, p.lng - loc.lng);
            const d2 = Math.hypot(best.lat - loc.lat, best.lng - loc.lng);
            return d1 < d2 ? p : best;
          });
          setRecommended(nearest);
        },
        () => {
          // Fallback to random
          setRecommended(unvisited[Math.floor(Math.random() * unvisited.length)]);
        },
        { enableHighAccuracy: false, timeout: 5000 }
      );
    } else {
      setRecommended(unvisited[Math.floor(Math.random() * unvisited.length)]);
    }
  }, [places]);

  function pickRandom() {
    if (unvisited.length === 0) return;
    setRecommended(unvisited[Math.floor(Math.random() * unvisited.length)]);
  }

  if (unvisited.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-center">
        <p className="text-green-800 font-medium">Браво! Посетил си всички места! 🎉</p>
      </div>
    );
  }

  if (!recommended) {
    return (
      <div className="bg-gray-50 rounded-xl p-4 mb-4 text-center text-sm text-gray-500">
        Зареждаме предложение...
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {userLoc ? 'Най-близо до теб' : 'Предложение'}
          </p>
          <h3 className="font-semibold text-gray-900">{recommended.name}</h3>
          {recommended.region && (
            <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5">
              <MapPin size={12} /> {recommended.region}
            </p>
          )}
        </div>
        <button
          onClick={pickRandom}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
          aria-label="Случайно място"
          title="Друго предложение"
        >
          <Shuffle size={18} />
        </button>
      </div>
      <Link
        href={`/places/${recommended.id}`}
        className="mt-3 block w-full text-center bg-primary text-white rounded-lg py-2 text-sm font-medium active:opacity-90"
      >
        Виж детайли
      </Link>
    </div>
  );
}
