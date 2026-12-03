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
  favorited?: boolean;
  category: string;
  region?: string;
  lat: number;
  lng: number;
  stamp?: string;
};

function chip(on: boolean) {
  return `neon-chip ${on ? 'neon-chip-on' : ''}`;
}

export default function PlacesList({ places, initialRegion }: { places: PlaceItem[]; initialRegion?: string }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'visited' | 'new' | 'favorites'>('all');
  const [category, setCategory] = useState<string>('all');
  const [region, setRegion] = useState<string>(initialRegion || 'all');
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
    if (filter === 'favorites') result = result.filter((p) => p.favorited);
    if (category !== 'all') result = result.filter((p) => p.category === category);
    if (region !== 'all') result = result.filter((p) => p.region === region);

    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter((p) => {
        const name = (p.name || '').toLowerCase();
        const reg = (p.region || '').toLowerCase();
        const desc = (p.description || '').toLowerCase();
        const stamp = (p.stamp || '').toLowerCase();
        return name.includes(q) || reg.includes(q) || desc.includes(q) || stamp === q || `№${stamp}` === q;
      });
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
          placeholder="Търси място, област или №"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="neon-input flex-1"
        />
        <button
          onClick={requestLocation}
          disabled={locating}
          className="neon-btn-ghost px-3 py-2 flex items-center gap-1 text-sm shrink-0"
          title="Сортирай по близост"
        >
          <LocateFixed size={16} />
          {locating ? '...' : 'Близо'}
        </button>
      </div>

      {userLoc && sortBy === 'distance' && (
        <p className="text-xs text-neon-green mb-2 text-center">Сортирано по разстояние от теб</p>
      )}

      <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
        {(['all', 'visited', 'new', 'favorites'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={chip(filter === f)}>
            {f === 'all' ? 'Всички' : f === 'visited' ? 'С печат' : f === 'new' ? 'Без печат' : 'Любими'}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
        <button onClick={() => setCategory('all')} className={chip(category === 'all')}>
          Всички категории
        </button>
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={chip(category === c)}>
            {CATEGORY_LABELS[c] ?? c}
          </button>
        ))}
      </div>

      {regions.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          <button onClick={() => setRegion('all')} className={chip(region === 'all')}>
            Всички области
          </button>
          {regions.map((r) => (
            <button key={r} onClick={() => setRegion(r)} className={chip(region === r)}>
              {r}
            </button>
          ))}
        </div>
      )}

      {(query || filter !== 'all' || category !== 'all' || region !== 'all' || sortBy !== 'name') && (
        <div className="mb-3 text-center">
          <button
            onClick={() => {
              setQuery('');
              setFilter('all');
              setCategory('all');
              setRegion('all');
              setSortBy('name');
              setUserLoc(null);
            }}
            className="text-xs text-primary underline"
          >
            Изчисти филтрите
          </button>
        </div>
      )}

      <p className="text-xs text-muted mb-2">
        {filtered.length} {filtered.length === 1 ? 'място' : 'места'}
      </p>

      <ul className="space-y-2">
        {filtered.map((p) => (
          <li key={p.id}>
            <Link href={`/places/${p.id}`} className="glass block rounded-2xl p-4 active:scale-[0.99] transition-transform">
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold truncate">{p.name}</h2>
                  <p className="text-xs text-primary mt-0.5">
                    {CATEGORY_LABELS[p.category] ?? p.category}
                    {p.region ? ` · ${p.region}` : ''}
                    {p.distance != null && Number.isFinite(p.distance) && (
                      <span className="text-muted ml-2">· {formatDistanceKm(p.distance)}</span>
                    )}
                  </p>
                  <p className="text-sm text-muted mt-1 line-clamp-2">{p.description}</p>
                </div>
                <span className={`stamp shrink-0 ${p.visited ? 'stamp-on' : ''}`} aria-hidden="true">
                  {p.stamp || '•'}
                </span>
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && <p className="text-center text-muted py-8">Няма намерени места</p>}
      </ul>
    </div>
  );
}
