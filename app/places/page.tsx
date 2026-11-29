import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import PlacesList from '@/components/PlacesList';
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

  const places = await prisma.place.findMany({
    include: user
      ? { visits: { where: { userId: user.id } } }
      : undefined,
    orderBy: { name: 'asc' },
  });

  const listItems = places.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    visited: user ? ((p as { visits?: unknown[] }).visits?.length ?? 0) > 0 : false,
    category: p.category,
    region: p.region,
    lat: p.lat,
    lng: p.lng,
  }));

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-2">
        {initialRegion ? `Места в ${initialRegion}` : 'Всички места'}
      </h1>
      {!user && (
        <div className="mb-4 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p className="mb-2">
            Разглеждаш като гост. За да отбелязваш посещения и да виждаш прогреса си,{' '}
            <Link href="/login" className="font-medium underline underline-offset-2">
              влез
            </Link>{' '}
            или{' '}
            <Link href="/register" className="font-medium underline underline-offset-2">
              се регистрирай
            </Link>
            .
          </p>
        </div>
      )}
      {listItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Няма добавени места все още.</p>
          <p className="text-sm mt-2">Опитай отново след малко.</p>
        </div>
      ) : (
        <PlacesList places={listItems} initialRegion={initialRegion} />
      )}
    </main>
  );
}
