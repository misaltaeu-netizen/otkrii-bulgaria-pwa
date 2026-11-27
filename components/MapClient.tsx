'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { LocateFixed } from 'lucide-react';

const BulgariaMap = dynamic(() => import('@/components/BulgariaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-xl">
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

export default function MapClient({ places }: { places: Place[] }) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');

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

  useEffect(() => {
    // Optional: auto-locate on first load if permission already granted
  }, []);

  return (
    <div className="relative h-full w-full">
      <BulgariaMap places={places} userLocation={userLocation} />
      <button
        onClick={locateMe}
        disabled={locating}
        className="absolute top-3 right-3 z-[1000] bg-white p-2.5 rounded-full shadow-lg border border-gray-200 active:scale-95 transition-transform"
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