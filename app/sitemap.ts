import { MetadataRoute } from 'next';
import { getAppUrl } from '@/lib/app-url';
import { getCatalog } from '@/lib/catalog';
import { ntoId } from '@/lib/places';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getAppUrl();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/places`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/regions`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/leaderboard`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${base}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/register`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const placePages: MetadataRoute.Sitemap = getCatalog()
    .filter((p) => p.stamp)
    .map((p) => ({
      url: `${base}/places/${ntoId(p.stamp!)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  return [...staticPages, ...placePages];
}
