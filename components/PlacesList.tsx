'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { CATEGORY_LABELS } from '@/lib/categories';
import { distanceKm, formatDistanceKm } from '@/lib/geo';
import { LocateFixed } from 'lucide-react';

type PlaceItem = {
  id: string;
  name: string;
  description: string;
  visited: boolean;
  category: string;
  region?: string;
  lat: number;
  lng: number;
};

export default function PlacesList({ places }: { places: PlaceItem[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'visited' | 'new'>('all');
  const [category, setCategory] = useState<string>('all');
  const [region, setRegion] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'distance'>('name');
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  const safePlaces = useMemo(() => (Array.isArray(places) ? places : []), [places]);

  const categories = useMemo(() => {
    const set = new Set(safePlaces.map((p) => p.category).filter(Boolean));
    return Array.from(set).sort();
  }, [safePlaces]);

  const regions = useMemo(() => {
    const set = new Set(
      safePlaces.map((p) => p.region).filter((r): r is string => Boolean(r && r.trim()))
    );
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'bg'));
  }, [safePlaces]);

  function requestLocation() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSortBy('distance');
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const filtered = useMemo(() => {
    let result = safePlaces.map((p) => {
      const dist =
        userLoc != null && Number.isFinite(p.lat) && Number.isFinite(p.lng)
          ? distanceKm(userLoc.lat, userLoc.lng, p.lat, p.lng)
          : null;
      return { ...p, distance: dist };
    });

    if (filter === 'visited') result = result.filter((p) => p.visited);
    if (filter === 'new') result = result.filter((p) => !p.visited);
    if (category !== 'all') result = result.filter((p) => p.category === category);
    if (region !== 'all') result = result.filter((p) => p.region === region);

    const q = query.trim().toLowerCase();
    if (q) {
      // Името и областта съвпадат по част от думата, описанието само по начало на дума.
      const wordStart = new RegExp(`(^|[^\\p{L}])${q.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}`, 'u');
      result = result.filter(
        (p) =>
          (p.name || '').toLowerCase().includes(q) ||
          (p.region || '').toLowerCase().includes(q) ||
          wordStart.test((p.description || '').toLowerCase())
      );
    }

    if (sortBy === 'distance' && userLoc) {
      result.sort((a, b) => (a.distance ?? 9999) - (b.distance ?? 9999));
    } else {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'bg'));
    }

    return result;
  }, [safePlaces, filter, category, region, query, sortBy, userLoc]);

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="search"
          placeholder="Търси места..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={requestLocation}
          disabled={locating}
          className="px-3 py-2 rounded-xl border border-gray-200 bg-white flex items-center gap-1 text-sm text-primary shrink-0"
          title="Сортирай по близост"
        >
          <LocateFixed size={16} />
          {locating ? '...' : 'Близо'}
        </button>
      </div>

      {userLoc && sortBy === 'distance' && (
        <p className="text-xs text-green-600 mb-2 text-center">
          Сортирано по разстояние от теб
        </p>
      )}

      <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
        {(['all', 'visited', 'new'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {f === 'all' ? 'Всички' : f === 'visited' ? 'Посетени' : 'Нови'}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCategory('all')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
            category === 'all'
              ? 'bg-primary/15 text-primary'
              : 'bg-gray-50 text-gray-500'
          }`}
        >
          Всички категории
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
              category === c
                ? 'bg-primary/15 text-primary'
                : 'bg-gray-50 text-gray-500'
            }`}
          >
            {CATEGORY_LABELS[c] ?? c}
          </button>
        ))}
      </div>

      {regions.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          <button
            onClick={() => setRegion('all')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
              region === 'all'
                ? 'bg-sky-100 text-sky-800'
                : 'bg-gray-50 text-gray-500'
            }`}
          >
            Всички области
          </button>
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
                region === r
                  ? 'bg-sky-100 text-sky-800'
                  : 'bg-gray-50 text-gray-500'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 mb-2">
        {filtered.length} {filtered.length === 1 ? 'място' : 'места'}
      </p>

      <ul className="space-y-2">
        {filtered.map((p) => (
          <li key={p.id}>
            <Link
              href={`/places/${p.id}`}
              className="block bg-white rounded-xl p-4 shadow-sm border border-gray-100 active:bg-gray-50"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h2 className="font-semibold truncate">{p.name}</h2>
                  <p className="text-xs text-primary mt-0.5">
                    {CATEGORY_LABELS[p.category] ?? p.category}
                    {p.region ? ` · ${p.region}` : ''}
                    {p.distance != null && Number.isFinite(p.distance) && (
                      <span className="text-gray-400 ml-2">
                        · {formatDistanceKm(p.distance)}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{p.description}</p>
                </div>
                <span
                  className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full ${
                    p.visited
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {p.visited ? '✓' : '•'}
                </span>
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-8">Няма намерени места</p>
        )}
      </ul>
    </div>
  );
}
