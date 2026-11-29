export type Badge = {
  threshold: number;
  name: string;
  description: string;
  emoji: string;
};

export const BADGES: Badge[] = [
  { threshold: 1, name: 'Първи стъпки', description: 'Посети първото си място', emoji: '🌱' },
  { threshold: 5, name: 'Изследовател', description: 'Посети 5 места', emoji: '🧭' },
  { threshold: 10, name: 'Пътешественик', description: 'Посети 10 места', emoji: '🚶' },
  { threshold: 15, name: 'Откривател', description: 'Посети 15 места', emoji: '🔍' },
  { threshold: 20, name: 'Приключенец', description: 'Посети 20 места', emoji: '🏔️' },
  { threshold: 25, name: 'Майстор', description: 'Посети 25 места', emoji: '⭐' },
  { threshold: 30, name: 'Легенда', description: 'Посети 30 места', emoji: '👑' },
  { threshold: 35, name: 'Посланик', description: 'Посети 35 места', emoji: '🇧🇬' },
  { threshold: 40, name: 'Изследовател на България', description: 'Посети 40 места', emoji: '🗺️' },
  { threshold: 50, name: 'Хроникьор', description: 'Посети 50 места', emoji: '📜' },
  { threshold: 60, name: 'Пазител на традициите', description: 'Посети 60 места', emoji: '🏛️' },
  { threshold: 75, name: 'Майстор на пътищата', description: 'Посети 75 места', emoji: '🏆' },
  { threshold: 100, name: 'Откривател на България', description: 'Посети всички 100 места!', emoji: '🌟' },
];

export const BADGE_THRESHOLDS = BADGES.map((b) => b.threshold);

export function getUnlockedBadges(visitedCount: number): Badge[] {
  return BADGES.filter((b) => visitedCount >= b.threshold);
}

export function getNextBadge(visitedCount: number): Badge | null {
  return BADGES.find((b) => visitedCount < b.threshold) ?? null;
}

export function getPoints(visitedCount: number): number {
  return visitedCount * 10;
}

export function getBadgeProgress(visitedCount: number) {
  const next = getNextBadge(visitedCount);
  if (!next) return { current: visitedCount, next: null, remaining: 0 };
  const prev = BADGES.filter((b) => b.threshold <= visitedCount).pop();
  const prevThreshold = prev?.threshold ?? 0;
  return {
    current: visitedCount,
    next: next.threshold,
    remaining: next.threshold - visitedCount,
    prevThreshold,
  };
}
