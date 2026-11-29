import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import VisitButton from '@/components/VisitButton';
import PlaceImage from '@/components/PlaceImage';
import Link from 'next/link';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { getCategoryLabel } from '@/lib/categories';
import { getCatalogPlace } from '@/lib/catalog';
import PlaceDetails from '@/components/PlaceDetails';
import SharePlace from '@/components/SharePlace';
import { getAppUrl } from '@/lib/app-url';

export const dynamic = 'force-dynamic';

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSession();
  const { id } = await params;

  const place = await prisma.place.findUnique({
    where: { id },
    include: user
      ? { visits: { where: { userId: user.id } } }
      : undefined,
  });

  if (!place) notFound();

  const visited = user
    ? ((place as { visits?: unknown[] }).visits?.length ?? 0) > 0
    : false;
  const details = getCatalogPlace(place.name)?.details;
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
  const attribution = [place.imageAuthor, place.imageLicense].filter(Boolean).join(', ');

  return (
    <main className="p-4 max-w-lg mx-auto pb-24">
      <Link
        href="/places"
        className="inline-flex items-center gap-1 text-sm text-primary mb-4 active:opacity-70"
      >
        <ArrowLeft size={16} />
        Назад към списъка
      </Link>

      <PlaceImage
        src={place.imageUrl}
        alt={place.imageIsAi ? `${place.name} (AI илюстрация)` : place.name}
        className="relative w-full h-56 rounded-2xl overflow-hidden mb-2 shadow-sm"
        priority
        aiLabel={place.imageIsAi}
      />
      {place.imageIsAi ? (
        <p className="text-[11px] text-gray-500 mb-4 leading-snug">
          AI илюстрация по истинския вид на обекта, не е снимка.
        </p>
      ) : (
        attribution && (
          <p className="text-[11px] text-gray-500 mb-4 leading-snug">
            Снимка:{' '}
            {place.imageSourceUrl ? (
              <a href={place.imageSourceUrl} className="underline underline-offset-2" rel="noreferrer">
                {attribution}
              </a>
            ) : (
              attribution
            )}
            {' · Wikimedia Commons'}
          </p>
        )
      )}

      <h1 className="text-2xl font-bold mb-1">{place.name}</h1>
      <p className="text-sm text-primary mb-3 font-medium">
        {getCategoryLabel(place.category)}
        {place.region ? ` · ${place.region}` : ''}
      </p>
      <p className="text-gray-600 mb-4 leading-relaxed">{place.description}</p>

      <div className="mb-5">
        <SharePlace name={place.name} url={`${getAppUrl()}/places/${place.id}`} />
      </div>

      <PlaceDetails details={details} />

      {place.practical && (
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-4 text-sm text-amber-950">
          <p className="font-medium mb-1">Практическа информация</p>
          <p className="leading-relaxed">{place.practical}</p>
        </div>
      )}

      {place.wikiUrl && (
        <p className="text-sm mb-4">
          <a href={place.wikiUrl} className="text-primary underline underline-offset-2" rel="noreferrer">
            Източник: Уикипедия
          </a>
        </p>
      )}

      <div className="flex gap-3 mb-5">
        <a
          href={mapsUrl}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-medium py-3 rounded-xl active:bg-blue-700"
        >
          <Navigation size={18} />
          Навигирай
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
          className="inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 font-medium px-4 py-3 rounded-xl active:bg-gray-50"
        >
          <MapPin size={18} />
          Карта
        </a>
      </div>

      {user ? (
        <>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-4 text-sm">
            <p className="font-medium text-green-800">
              {visited ? '✓ Вече си посетил това място' : 'Отбележи посещението и вземи +10 точки'}
            </p>
          </div>
          <VisitButton placeId={place.id} alreadyVisited={visited} />
        </>
      ) : (
        <div className="rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-center">
          <p className="font-medium text-green-900 mb-2">
            Влез, за да отбележиш „Бях тук“ и да получиш +10 точки
          </p>
          <div className="flex gap-2 justify-center">
            <Link
              href={`/login?from=/places/${place.id}`}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium"
            >
              Вход
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg border border-green-300 bg-white text-green-800 text-sm font-medium"
            >
              Регистрация
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
