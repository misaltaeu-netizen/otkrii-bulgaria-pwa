import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import PlacesList from '@/components/PlacesList';

export const dynamic = 'force-dynamic';

export default async function PlacesPage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const places = await prisma.place.findMany({
    include: {
      visits: { where: { userId: user.id } },
    },
    orderBy: { name: 'asc' },
  });

  const listItems = places.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    visited: p.visits.length > 0,
    category: p.category,
    region: p.region,
    lat: p.lat,
    lng: p.lng,
  }));

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Всички места</h1>
      {listItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Няма добавени места все още.</p>
          <p className="text-sm mt-2">След деплой извикай /api/seed (с ?secret=SEED_SECRET в production) или локално npm run db:seed.</p>
        </div>
      ) : (
        <PlacesList places={listItems} />
      )}
    </main>
  );
}
