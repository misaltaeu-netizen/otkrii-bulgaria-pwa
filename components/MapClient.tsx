'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, Component, ReactNode } from 'react';
import { LocateFixed } from 'lucide-react';

const BulgariaMap = dynamic(() => import('@/components/BulgariaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-[#f3f4f6] rounded-xl">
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
        <div className="h-full w-full flex items-center justify-center bg-[#f3f4f6] rounded-xl">
          <p className="text-muted text-center px-4">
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

  useEffect(() => {
    setMounted(true);
  }, []);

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
      <div className="h-full w-full flex items-center justify-center bg-[#f3f4f6] rounded-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <MapErrorBoundary>
        <BulgariaMap places={places || []} userLocation={userLocation} />
      </MapErrorBoundary>
      <button
        onClick={locateMe}
        disabled={locating}
        className="absolute top-3 right-3 z-[1000] min-h-11 min-w-11 flex items-center justify-center bg-white border border-[#e5e7eb] rounded-full shadow-sm text-[#15803d]"
        title="Моето местоположение"
      >
        {locating ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary" />
        ) : (
          <LocateFixed size={20} className="text-primary" />
        )}
      </button>
      {locError && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1000] bg-red-500/90 text-white text-xs px-3 py-1.5 rounded-full shadow">
          {locError}
        </div>
      )}
    </div>
  );
}
