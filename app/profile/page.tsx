import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { Award, Star } from 'lucide-react';

const BADGES = [
  { name: 'Начинаещ откривател', minVisits: 1, icon: Star },
  { name: 'Пътешественик', minVisits: 3, icon: Award },
  { name: 'Майстор на България', minVisits: 5, icon: Award },
  { name: 'Легенда', minVisits: 10, icon: Award },
];

export default async function ProfilePage() {
  const user = await getSession();
  if (!user) redirect('/login');

  const visitsCount = await prisma.visit.count({
    where: { userId: user.id },
  });
  const points = visitsCount * 10;

  const earnedBadges = BADGES.filter((b) => visitsCount >= b.minVisits);

  return (
    <main className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Моят профил</h1>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <p className="text-lg">{user.email}</p>
        <p className="text-3xl font-bold text-primary mt-2">{points} точки</p>
        <p className="text-sm text-gray-600">Посетени места: {visitsCount}</p>
      </div>
      <h2 className="text-xl font-semibold mb-3">Значки</h2>
      <div className="space-y-2">
        {BADGES.map((badge) => {
          const earned = earnedBadges.some((b) => b.name === badge.name);
          const Icon = badge.icon;
          return (
            <div
              key={badge.name}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                earned ? 'bg-green-50 border border-primary' : 'bg-gray-100 opacity-60'
              }`}
            >
              <Icon className={earned ? 'text-primary' : 'text-gray-400'} />
              <div>
                <p className="font-medium">{badge.name}</p>
                <p className="text-xs text-gray-600">
                  {badge.minVisits} посещения
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
