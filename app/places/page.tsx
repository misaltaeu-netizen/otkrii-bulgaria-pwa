import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { redirect } from 'next/navigation';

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
        {places.map((p) => {
          const visited = p.visits.length > 0;
          return (
            <Link
              key={p.id}
              href={`/places/${p.id}`}
              className="block bg-white p-4 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-semibold">{p.name}</h2>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-1">{p.description}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    visited ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {visited ? 'Посетено' : 'Ново'}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
