'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shuffle } from 'lucide-react';

type PlaceItem = {
  id: string;
  visited: boolean;
};

export default function RandomUnvisitedButton({ places }: { places: PlaceItem[] }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function goRandom() {
    const unvisited = places.filter((p) => !p.visited);
    if (unvisited.length === 0) {
      return;
    }
    setLoading(true);
    const random = unvisited[Math.floor(Math.random() * unvisited.length)];
    router.push(`/places/${random.id}`);
  }

  const count = places.filter((p) => !p.visited).length;
  if (count === 0) return null;

  return (
    <button
      type="button"
      onClick={goRandom}
      disabled={loading}
      className="neon-btn-ghost w-full py-3 flex items-center justify-center gap-2 text-sm font-medium"
    >
      <Shuffle size={16} />
      {loading ? 'Отварям...' : `Случаен непосетен (${count})`}
    </button>
  );
}
