import { getSession } from '@/lib/auth';
import PlacesList from '@/components/PlacesList';
import { listAppPlaces } from '@/lib/places';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PlacesPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const user = await getSession();
  const params = await searchParams;
  const initialRegion = params.region || undefined;
  const places = await listAppPlaces(user?.id);

  const listItems = places.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    visited: p.visited,
    favorited: p.favorited,
    category: p.category,
    region: p.region,
    lat: p.lat,
    lng: p.lng,
    stamp: p.stamp,
  }));

  return (
    <main className="p-4 max-w-3xl mx-auto fade-up">
      <p className="text-sm font-medium text-muted mb-1">Печати 1–100</p>
      <h1 className="text-2xl font-black mb-3 neon-title">
        {initialRegion ? `Места в ${initialRegion}` : 'Всички места'}
      </h1>
      {!user && (
        <div className="mb-4 glass rounded-2xl px-4 py-3 text-sm">
          <p>
            Разглеждаш като гост. За да събираш печати и да виждаш прогреса си,{' '}
            <Link href="/login" className="font-medium text-primary underline underline-offset-2">
              влез
            </Link>{' '}
            или{' '}
            <Link href="/register" className="font-medium text-primary underline underline-offset-2">
              се регистрирай
            </Link>
            .
          </p>
        </div>
      )}
      {listItems.length === 0 ? (
        <div className="text-center py-12 text-muted">
          <p>Няма добавени места все още.</p>
          <p className="text-sm mt-2">Опитай отново след малко.</p>
        </div>
      ) : (
        <PlacesList places={listItems} initialRegion={initialRegion} />
      )}
    </main>
  );
}
