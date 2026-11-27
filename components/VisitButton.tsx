'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function VisitButton({
  placeId,
  visited: initialVisited,
}: {
  placeId: string;
  visited: boolean;
}) {
  const [visited, setVisited] = useState(initialVisited);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleVisit() {
    if (visited) return;
    setLoading(true);
    const res = await fetch('/api/visits', {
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
      onClick={handleVisit}
      disabled={visited || loading}
      className={`w-full py-3 rounded font-medium text-white ${
        visited ? 'bg-gray-400' : 'bg-primary'
      }`}
    >
      {visited ? 'Вече си бил тук (+10 точки)' : loading ? 'Записване...' : 'Бях тук (+10 точки)'}
    </button>
  );
}
