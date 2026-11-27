import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import MapClient from '@/components/MapClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const places = await prisma.place.findMany({
    include: {
      visits: { where: { userId: user.id } },
    },
  });

  const mapPlaces = places.map((p) => ({
    id: p.id,
    name: p.name,
    lat: p.lat,
    lng: p.lng,
    visited: p.visits.length > 0,
  }));

  const visitedCount = mapPlaces.filter((p) => p.visited).length;

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1 text-center">Открий България</h1>
      <p className="text-sm text-gray-500 mb-1 text-center">
        Посетени: {visitedCount} / {places.length}
      </p>
      <p className="text-xs text-gray-400 mb-4 text-center">
        Зелен маркер = посетено · Червен = още не · Син = ти
      </p>
      <div className="h-[70vh] w-full rounded-xl overflow-hidden shadow">
        <MapClient places={mapPlaces} />
      </div>
    </main>
  );
}
