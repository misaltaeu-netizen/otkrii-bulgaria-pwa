'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { CATEGORY_LABELS } from '@/lib/categories';

type PlaceItem = {
  id: string;
  name: string;
  description: string;
  visited: boolean;
  category: string;
};

export default function PlacesList({ places }: { places: PlaceItem[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'visited' | 'new'>('all');
  const [category, setCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set(places.map((p) => p.category));
    return Array.from(set).sort();
  }, [places]);

  const filtered = useMemo(() => {
    let result = places;
    if (filter === 'visited') result = result.filter((p) => p.visited);
    if (filter === 'new') result = result.filter((p) => !p.visited);
    if (category !== 'all') result = result.filter((p) => p.category === category);
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [places, filter, category, query]);

  return (
    <div>
      <input
        type="search"
        placeholder="Търси места..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-gray-200 mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
      />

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

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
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
