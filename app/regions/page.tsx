import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Региони' };

export default async function RegionsPage() {
  const user = await getSession();

  const places = await prisma.place.findMany({
    include: user
      ? {
          visits: { where: { userId: user.id }, select: { id: true } },
        }
      : undefined,
  });

  const byRegion = new Map<string, { total: number; visited: number }>();

  for (const p of places) {
    const region = p.region?.trim() || 'Друго';
    const entry = byRegion.get(region) ?? { total: 0, visited: 0 };
    entry.total += 1;
    if (user && (p as { visits?: { id: string }[] }).visits && (p as { visits?: { id: string }[] }).visits!.length > 0) {
      entry.visited += 1;
    }
    byRegion.set(region, entry);
  }

  const regions = Array.from(byRegion.entries())
    .map(([name, stats]) => ({
      name,
      ...stats,
      percent: stats.total > 0 && user ? Math.round((stats.visited / stats.total) * 100) : 0,
    }))
    .sort((a, b) => {
      if (user) {
        return b.percent - a.percent || a.name.localeCompare(b.name, 'bg');
      }
      return a.name.localeCompare(b.name, 'bg');
    });

  const totalVisited = regions.reduce((s, r) => s + r.visited, 0);
  const totalPlaces = regions.reduce((s, r) => s + r.total, 0);

  return (
    <main className="p-4 max-w-lg mx-auto pb-24">
      <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
        <MapPin size={24} className="text-primary" />
        Региони
      </h1>

      {user ? (
        <p className="text-sm text-gray-500 mb-4">
          Прогрес по региони · {totalVisited} / {totalPlaces} места
        </p>
      ) : (
        <div className="mb-4 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-center">
          <p className="text-sm text-green-900 font-medium mb-1">
            {totalPlaces} места в {regions.length} региона
          </p>
          <p className="text-xs text-green-800 mb-3">
            Влез, за да видиш личния си прогрес по региони.
          </p>
          <div className="flex gap-2 justify-center">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium active:opacity-90"
            >
              Вход
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg border border-green-300 bg-white text-green-800 text-sm font-medium active:bg-green-50"
            >
              Регистрация
            </Link>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {regions.map((r) => (
          <Link
            key={r.name}
            href={`/places?region=${encodeURIComponent(r.name)}`}
            className="block bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-primary/30 transition-colors"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">{r.name}</span>
              <span className="text-sm text-gray-600">
                {user ? `${r.visited}/${r.total} · ${r.percent}%` : `${r.total} места`}
              </span>
            </div>
            {user && (
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${r.percent}%` }}
                />
              </div>
            )}
          </Link>
        ))}
      </div>

      {regions.length === 0 && (
        <p className="text-center text-gray-500 mt-8">Няма заредени места.</p>
      )}
    </main>
  );
}
