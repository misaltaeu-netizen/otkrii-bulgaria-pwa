import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import VisitButton from '@/components/VisitButton';
import Image from 'next/image';

export default async function PlaceDetailPage({ params }: { params: { id: string } }) {
  const user = await getSession();
  if (!user) redirect('/login');

  const place = await prisma.place.findUnique({
    where: { id },
    include: {
      visits: { where: { userId: user.id } },
    },
  });

  if (!place) notFound();

  const visited = place.visits.length > 0;

  return (
    <main className="p-4 max-w-lg mx-auto">
      <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-gray-200">
        {place.imageUrl && (
          <Image
            src={place.imageUrl}
            alt={place.name}
            fill
            className="object-cover"
            unoptimized
          />
        )}
      </div>
      <h1 className="text-2xl font-bold mb-2">{place.name}</h1>
      <p className="text-gray-600 mb-6">{place.description}</p>
      <VisitButton placeId={place.id} alreadyVisited={visited} />
    </main>
  );
}
