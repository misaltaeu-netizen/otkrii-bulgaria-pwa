import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import PlacesList from '@/components/PlacesList';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PlacesPage() {
  const user = await getSession();

  const places = await prisma.place.findMany({
    include: {
      visits: user ? { where: { userId: user.id } } : { where: { userId: 'none' } },
    },
    orderBy: { name: 'asc' },
  });

  const listItems = places.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    visited: user ? p.visits.length > 0 : false,
    category: p.category,
    region: p.region,
    lat: p.lat,
    lng: p.lng,
  }));

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Всички места</h1>
      {!user && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-center text-sm text-amber-800">
          Влез, за да отбелязваш посещения и да трупаш точки.{' '}
          <Link href="/login" className="underline font-medium">Вход</Link>
          {' · '}
          <Link href="/register" className="underline font-medium">Регистрация</Link>
        </div>
      )}
      {listItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Няма добавени места все още.</p>
          <p className="text-sm mt-2">Опитай отново след малко.</p>
        </div>
      ) : (
        <PlacesList places={listItems} />
      )}
    </main>
  );
}
