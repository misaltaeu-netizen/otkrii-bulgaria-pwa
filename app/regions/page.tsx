import { getSession } from '@/lib/auth';
import { listAppPlaces } from '@/lib/places';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Региони' };

export default async function RegionsPage() {
  const user = await getSession();
  const places = await listAppPlaces(user?.id);

  const byRegion = new Map<string, { total: number; visited: number }>();

  for (const p of places) {
    const region = p.region?.trim() || 'Друго';
    const entry = byRegion.get(region) ?? { total: 0, visited: 0 };
    entry.total += 1;
    if (p.visited) entry.visited += 1;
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
    <main className="p-4 max-w-3xl mx-auto pb-24 fade-up">
      <h1 className="text-2xl font-black mb-1 flex items-center gap-2 neon-title">
        <MapPin size={24} className="text-primary" />
        Региони
      </h1>

      {user ? (
        <p className="text-sm text-muted mb-4">
          Прогрес по региони · {totalVisited} / {totalPlaces} печата
        </p>
      ) : (
        <div className="mb-4 glass rounded-2xl px-4 py-3 text-center">
          <p className="text-sm font-medium mb-1">
            {totalPlaces} места в {regions.length} региона
          </p>
          <p className="text-xs text-muted mb-3">Влез, за да видиш личния си прогрес по региони.</p>
          <div className="flex gap-2 justify-center">
            <Link href="/login" className="neon-btn px-4 py-2 text-sm">
              Вход
            </Link>
            <Link href="/register" className="neon-btn-ghost px-4 py-2 text-sm">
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
            className="block glass rounded-2xl p-4 transition-transform active:scale-[0.99]"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">{r.name}</span>
              <span className="text-sm text-primary">
                {user ? `${r.visited}/${r.total} · ${r.percent}%` : `${r.total} места`}
              </span>
            </div>
            {user && (
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${r.percent}%` }} />
              </div>
            )}
          </Link>
        ))}
      </div>

      {regions.length === 0 && <p className="text-center text-muted mt-8">Няма заредени места.</p>}
    </main>
  );
}
