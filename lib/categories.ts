export const CATEGORY_LABELS: Record<string, string> = {
  monastery: 'Манастир',
  church: 'Църква',
  city: 'Град',
  nature: 'Природа',
  historical: 'История',
  park: 'Парк',
  other: 'Друго',
};

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}
