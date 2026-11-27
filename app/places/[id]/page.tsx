import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import VisitButton from '@/components/VisitButton';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSession();
  if (!user) redirect('/login');

  const { id } = await params;

  const place = await prisma.place.findUnique({
    where: { id },
    include: {
      visits: { where: { userId: user.id } },
    },
  });

  if (!place) notFound();

  const visited = place.visits.length > 0;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;

  return (
    <main className="p-4 max-w-lg mx-auto">
      <Link
        href="/places"
        className="inline-flex items-center gap-1 text-sm text-primary mb-4 active:opacity-70"
      >
        <ArrowLeft size={16} />
        Назад към списъка
      </Link>

      <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-5 bg-gray-200 shadow-sm">
        {place.imageUrl && (
          <Image
            src={place.imageUrl}
            alt={place.name}
            fill
            className="object-cover"
            unoptimized
            priority
          />
        )}
      </div>
      <h1 className="text-2xl font-bold mb-1">{place.name}</h1>
      <p className="text-sm text-primary mb-3 font-medium">
        {place.category === 'monastery' ? 'Манастир' :
         place.category === 'church' ? 'Църква' :
         place.category === 'city' ? 'Град' :
         place.category === 'nature' ? 'Природа' :
         place.category === 'historical' ? 'История' :
         place.category === 'park' ? 'Парк' : place.category}
      </p>
      <p className="text-gray-600 mb-4 leading-relaxed">{place.description}</p>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-primary mb-6 font-medium"
      >
        <MapPin size={16} />
        Отвори в Google Maps
      </a>

      <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-4 text-sm">
        <p className="font-medium text-green-800">
          {visited ? '✓ Вече си посетил това място' : 'Отбележи посещението и вземи +10 точки'}
        </p>
      </div>

      <VisitButton placeId={place.id} alreadyVisited={visited} />
    </main>
  );
}