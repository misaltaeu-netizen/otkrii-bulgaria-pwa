export type Badge = {
  id: string;
  name: string;
  description: string;
  requiredVisits: number;
  icon: string;
};

export const BADGES: Badge[] = [
  { id: 'explorer', name: 'Изследовател', description: 'Посети 1 място', requiredVisits: 1, icon: '🗺️' },
  { id: 'traveler', name: 'Пътешественик', description: 'Посети 5 места', requiredVisits: 5, icon: '🚶' },
  { id: 'adventurer', name: 'Авантюрист', description: 'Посети 10 места', requiredVisits: 10, icon: '⛰️' },
  { id: 'master', name: 'Майстор на България', description: 'Посети 20 места', requiredVisits: 20, icon: '🏆' },
];

export function getEarnedBadges(visitCount: number): Badge[] {
  return BADGES.filter((b) => visitCount >= b.requiredVisits);
}
