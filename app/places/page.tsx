import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Circle } from 'lucide-react';

export default async function PlacesPage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const places = await prisma.place.findMany({
    include: {
      visits: { where: { userId: user.id } },
    },
    orderBy: { name: 'asc' },
  });

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Всички места</h1>
      <div className="space-y-3">
        {places.map((place) => {
          const visited = place.visits.length > 0;
          return (
            <Link
              key={place.id}
              href={`/places/${place.id}`}
              className="block bg-white p-4 rounded-lg shadow flex items-center gap-3"
            >
              {visited ? (
                <CheckCircle className="text-primary" />
              ) : (
                <Circle className="text-gray-400" />
              )}
              <div>
                <h2 className="font-semibold">{place.name}</h2>
                <p className="text-sm text-gray-600 line-clamp-2">{place.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
