'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function VisitButton({
  placeId,
  alreadyVisited,
}: {
  placeId: string;
  alreadyVisited: boolean;
}) {
  const [visited, setVisited] = useState(alreadyVisited);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function markVisited() {
    if (visited) return;
    setLoading(true);
    const res = await fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placeId }),
    });
    if (res.ok) {
      setVisited(true);
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <button
      onClick={markVisited}
      disabled={visited || loading}
      className={`w-full py-3 rounded-xl font-medium text-white ${
        visited ? 'bg-green-500' : 'bg-primary'
      } disabled:opacity-70`}
    >
      {visited ? '✓ Бях тук (+10 точки)' : loading ? 'Записване...' : 'Бях тук'}
    </button>
  );
}
