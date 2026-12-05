import { getSession } from '@/lib/auth';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import VisitButton from '@/components/VisitButton';
import PlaceImage from '@/components/PlaceImage';
import Link from 'next/link';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { getCategoryLabel } from '@/lib/categories';
import { getCatalogPlace } from '@/lib/catalog';
import { getAppPlace } from '@/lib/places';
import PlaceDetails from '@/components/PlaceDetails';
import SharePlace from '@/components/SharePlace';
import FavoriteButton from '@/components/FavoriteButton';
import { getAppUrl } from '@/lib/app-url';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const place = await getAppPlace(id);
  if (!place) {
    return { title: 'Мястото не е намерено' };
  }
  const base = getAppUrl();
  const title = place.stamp
    ? `${place.name} · Печат №${place.stamp}`
    : place.name;
  const description =
    place.description.slice(0, 155) + (place.description.length > 155 ? '…' : '');
  const url = `${base}/places/${place.id}`;
  const image = place.imageUrl?.startsWith('http')
    ? place.imageUrl
    : `${base}${place.imageUrl || '/icon-512.png'}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Открий България`,
      description,
      url,
      siteName: 'Открий България',
      type: 'article',
      locale: 'bg_BG',
      images: [{ url: image, alt: place.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Открий България`,
      description,
      images: [image],
    },
  };
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSession();
  const { id } = await params;
  const place = await getAppPlace(id, user?.id);
  if (!place) notFound();

  const details = getCatalogPlace(place.name)?.details;
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
  const attribution = [place.imageAuthor, place.imageLicense].filter(Boolean).join(', ');

  return (
    <main className="p-4 max-w-3xl mx-auto pb-24 fade-up">
      <Link href="/places" className="inline-flex items-center gap-1 text-sm text-primary mb-4 active:opacity-70">
        <ArrowLeft size={16} />
        Назад към списъка
      </Link>

      <PlaceImage
        src={place.imageUrl}
        alt={place.imageIsAi ? `${place.name} (AI илюстрация)` : place.name}
        className="relative w-full h-56 rounded-2xl overflow-hidden mb-2 map-frame"
        priority
        aiLabel={place.imageIsAi}
      />
      {place.imageIsAi ? (
        <p className="text-sm text-muted mb-4 leading-snug">
          AI илюстрация по истинския вид на обекта, не е снимка.
        </p>
      ) : (
        attribution && (
          <p className="text-sm text-muted mb-4 leading-snug">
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

      <div className="flex items-start gap-3 mb-3">
        {place.stamp ? (
          <span className={`stamp stamp-lg shrink-0 ${place.visited ? 'stamp-on' : ''}`} aria-hidden="true">
            {place.stamp}
          </span>
        ) : null}
        <div className="min-w-0">
          {place.stamp ? (
            <p className="text-sm font-medium text-muted mb-1">Печат №{place.stamp}</p>
          ) : null}
          <h1 className="text-2xl font-black leading-tight">{place.name}</h1>
          <p className="text-sm text-primary mt-1 font-medium">
            {getCategoryLabel(place.category)}
            {place.region ? ` · ${place.region}` : ''}
          </p>
        </div>
      </div>

      <p className="text-muted mb-4 leading-relaxed">{place.description}</p>

      <div className="mb-5 flex items-center gap-3">
        <SharePlace name={place.name} url={`${getAppUrl()}/places/${place.id}`} />
        {user && <FavoriteButton placeId={place.id} initialFavorited={place.favorited} />}
      </div>

      <PlaceDetails details={details} />

      {place.practical && (
        <div className="glass rounded-2xl p-4 mb-4 text-sm">
          <p className="font-medium mb-1 text-neon-green">Практическа информация</p>
          <p className="leading-relaxed text-muted">{place.practical}</p>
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
        <a href={mapsUrl} className="neon-btn flex-1 inline-flex items-center justify-center gap-2 py-3">
          <Navigation size={18} />
          Навигирай
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
          className="neon-btn-ghost inline-flex items-center justify-center gap-2 px-4 py-3"
        >
          <MapPin size={18} />
          Карта
        </a>
      </div>

      {user ? (
        <>
          <div className="glass rounded-2xl p-4 mb-4 text-sm">
            <p className="font-medium">
              {place.visited
                ? 'Печатът вече е в книжката ти'
                : 'Събери печата на место и вземи +10 точки'}
            </p>
          </div>
          <VisitButton placeId={place.id} alreadyVisited={place.visited} />
        </>
      ) : (
        <div className="glass rounded-2xl p-4 text-sm text-center">
          <p className="font-medium mb-2">Влез, за да събереш печата и да получиш +10 точки</p>
          <div className="flex gap-2 justify-center">
            <Link href={`/login?from=/places/${place.id}`} className="neon-btn px-4 py-2 text-sm">
              Вход
            </Link>
            <Link href="/register" className="neon-btn-ghost px-4 py-2 text-sm">
              Регистрация
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
