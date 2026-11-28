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
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  async function markVisited() {
    if (visited) return;
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      const res = await fetch('/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ placeId }),
      });
      const data = await res.json();
      if (res.ok) {
        setVisited(true);
        setSuccess(true);
        router.refresh();
      } else {
        setError(data.error || 'Грешка при записване');
      }
    } catch {
      setError('Мрежова грешка');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={markVisited}
        disabled={visited || loading}
        className={`w-full py-3 rounded-xl font-medium text-white ${
          visited ? 'bg-green-500' : 'bg-primary'
        } disabled:opacity-70 active:scale-[0.98] transition-transform`}
      >
        {visited ? '✓ Бях тук (+10 точки)' : loading ? 'Записване...' : 'Бях тук'}
      </button>
      {success && (
        <p className="text-green-600 text-sm mt-2 text-center font-medium">
          Поздравления! +10 точки добавени.
        </p>
      )}
      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
    </div>
  );
}
