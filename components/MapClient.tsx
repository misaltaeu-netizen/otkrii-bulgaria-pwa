'use client';

import dynamic from 'next/dynamic';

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
  return <BulgariaMap places={places} />;
}
