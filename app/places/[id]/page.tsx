import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import Image from 'next/image';
import VisitButton from '@/components/VisitButton';

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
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
      <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden">
        <Image
          src={place.imageUrl}
          alt={place.name}
          fill
          className="object-cover"
        />
      </div>
      <h1 className="text-2xl font-bold mb-2">{place.name}</h1>
      <p className="text-gray-700 mb-4">{place.description}</p>
      <p className="text-sm text-gray-500 mb-4">
        Координати: {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
      </p>
      <VisitButton placeId={place.id} visited={visited} />
    </main>
  );
}
