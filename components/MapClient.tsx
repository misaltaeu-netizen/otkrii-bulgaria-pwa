'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, useMemo, Component, ReactNode } from 'react';
import { LocateFixed, Filter } from 'lucide-react';
import { CATEGORY_LABELS } from '@/lib/categories';

const BulgariaMap = dynamic(() => import('@/components/BulgariaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100 dark:bg-slate-800 rounded-xl">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  ),
});

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
  category?: string;
  region?: string;
};

class MapErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex items-center justify-center bg-gray-100 dark:bg-slate-800 rounded-xl">
          <p className="text-gray-500 dark:text-slate-400 text-center px-4">
            Картата не може да се зареди.<br />
            Опитай да презаредиш страницата.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function MapClient({ places }: { places: Place[] }) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [mounted, setMounted] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'visited' | 'new'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = useMemo(() => {
    const set = new Set(places.map((p) => p.category).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [places]);

  const filteredPlaces = useMemo(() => {
    let result = places;
    if (statusFilter === 'visited') result = result.filter((p) => p.visited);
    if (statusFilter === 'new') result = result.filter((p) => !p.visited);
    if (categoryFilter !== 'all') result = result.filter((p) => p.category === categoryFilter);
    return result;
  }, [places, statusFilter, categoryFilter]);

  function locateMe() {
    if (!navigator.geolocation) {
      setLocError('Геолокацията не се поддържа');
      return;
    }
    setLocating(true);
    setLocError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
        setLocating(false);
      },
      () => {
        setLocError('Не успяхме да определим местоположението');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  if (!mounted) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gray-100 dark:bg-slate-800 rounded-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <MapErrorBoundary>
        <BulgariaMap places={filteredPlaces} userLocation={userLocation} />
      </MapErrorBoundary>

      <div className="absolute top-3 left-3 z-[1000] flex gap-2">
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="bg-white dark:bg-slate-800 p-2.5 rounded-full shadow-lg border border-gray-200 dark:border-slate-700 active:scale-95 transition-transform"
          title="Филтри"
        >
          <Filter size={20} className="text-primary" />
        </button>
      </div>

      {showFilters && (
        <div className="absolute top-14 left-3 z-[1000] bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-3 w-56 text-sm">
          <div className="mb-2">
            <label className="block text-xs text-gray-500 dark:text-slate-400 mb-1">Статус</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1.5 text-sm"
            >
              <option value="all">Всички</option>
              <option value="visited">Посетени</option>
              <option value="new">Непосетени</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 dark:text-slate-400 mb-1">Категория</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1.5 text-sm"
            >
              <option value="all">Всички</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c] || c}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Показани: {filteredPlaces.length} / {places.length}
          </p>
        </div>
      )}

      <button
        onClick={locateMe}
        disabled={locating}
        className="absolute top-3 right-3 z-[1000] bg-white dark:bg-slate-800 p-2.5 rounded-full shadow-lg border border-gray-200 dark:border-slate-700 active:scale-95 transition-transform"
        title="Моето местоположение"
      >
        {locating ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary" />
        ) : (
          <LocateFixed size={20} className="text-primary" />
        )}
      </button>
      {locError && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1000] bg-red-500 text-white text-xs px-3 py-1.5 rounded-full shadow">
          {locError}
        </div>
      )}
    </div>
  );
}
