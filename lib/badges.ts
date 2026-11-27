export const BADGE_THRESHOLDS = [1, 5, 10, 15, 20, 25, 30, 35];

export function getUnlockedBadges(visitedCount: number) {
  return BADGE_THRESHOLDS.filter((t) => visitedCount >= t);
}

export function getNextBadge(visitedCount: number) {
  return BADGE_THRESHOLDS.find((t) => visitedCount < t) ?? null;
}

export function getPoints(visitedCount: number) {
  return visitedCount * 10;
}
