'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function FavoriteButton({
  placeId,
  initialFavorited = false,
}: {
  placeId: string;
  initialFavorited?: boolean;
}) {
  const [favorited, setFavorited] = useState(initialFavorited);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFavorited(initialFavorited);
  }, [initialFavorited]);

  async function toggle() {
    setLoading(true);
    try {
      const res = await fetch('/api/favorite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ placeId }),
      });
      const data = await res.json();
      if (res.ok) {
        setFavorited(data.favorited);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
        favorited
          ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200'
      }`}
      aria-label={favorited ? 'Премахни от любими' : 'Добави в любими'}
    >
      <Heart className={`h-4 w-4 ${favorited ? 'fill-current' : ''}`} />
      {favorited ? 'Любимо' : 'Любими'}
    </button>
  );
}
