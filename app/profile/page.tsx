import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getEarnedBadges, BADGES } from '@/lib/badges';

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const visitCount = await prisma.visit.count({ where: { userId: user.id } });
  const points = visitCount * 10;
  const earned = getEarnedBadges(visitCount);
  const nextBadge = BADGES.find((b) => b.requiredVisits > visitCount);

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-2">Профил</h1>
      <p className="text-gray-500 mb-6">{user.email}</p>

      <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
        <div className="text-3xl font-bold text-primary">{points}</div>
        <div className="text-sm text-gray-500">точки</div>
        <div className="mt-2 text-sm">Посетени места: {visitCount}</div>
        {nextBadge && (
          <div className="mt-3 text-sm text-gray-600">
            Следваща значка: {nextBadge.name} ({nextBadge.requiredVisits - visitCount} места)
          </div>
        )}
      </div>

      <h2 className="font-semibold mb-3">Значки</h2>
      <div className="grid grid-cols-2 gap-3">
        {BADGES.map((badge) => {
          const has = earned.some((e) => e.id === badge.id);
          return (
            <div
              key={badge.id}
              className={`p-3 rounded-xl border text-center ${
                has ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 opacity-60'
              }`}
            >
              <div className="text-2xl mb-1">{badge.icon}</div>
              <div className="font-medium text-sm">{badge.name}</div>
              <div className="text-xs text-gray-500">{badge.description}</div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
