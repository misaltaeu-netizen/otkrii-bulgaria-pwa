'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MAX_VISIT_DISTANCE_KM } from '@/lib/geo';

type UnlockedBadge = {
  name: string;
  emoji: string;
  description: string;
  threshold: number;
};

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
  const [badge, setBadge] = useState<UnlockedBadge | null>(null);
  const router = useRouter();

  function getPosition(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Браузърът не поддържа геолокация.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      });
    });
  }

  async function markVisited() {
    if (visited) return;
    setLoading(true);
    setError('');
    setSuccess(false);
    setBadge(null);
    try {
      let position: GeolocationPosition;
      try {
        position = await getPosition();
      } catch (geoErr) {
        const code =
          geoErr && typeof geoErr === 'object' && 'code' in geoErr
            ? (geoErr as GeolocationPositionError).code
            : null;
        if (code === 1) {
          setError(
            'Разреши достъп до местоположението, за да потвърдим, че наистина си на мястото (до 2 км).'
          );
        } else if (code === 3) {
          setError('Не успяхме да определим местоположението навреме. Опитай отново на открито.');
        } else {
          setError('Не успяхме да определим местоположението ти. Провери настройките за геолокация.');
        }
        return;
      }

      const res = await fetch('/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          placeId,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setVisited(true);
        setSuccess(true);
        if (data.unlockedBadge) {
          setBadge(data.unlockedBadge as UnlockedBadge);
        }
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
        className={`w-full py-3 ${visited ? 'neon-btn-green' : 'neon-btn'} disabled:opacity-70`}
      >
{visited ? 'Печатът е събран · +10 точки' : loading ? 'Проверка на местоположението...' : 'Събери печата'}
      </button>
      {!visited && (
        <p className="text-sm text-muted mt-2 text-center">
          За да събереш печата, трябва да си на по-малко от {MAX_VISIT_DISTANCE_KM} км от мястото.
        </p>
      )}
      {success && (
        <p className="text-sm mt-2 text-center font-medium text-green-700 dark:text-green-400">
          Поздравления! Печатът е в книжката. +10 точки.
        </p>
      )}
      {badge && (
        <div className="mt-3 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950 p-4 text-center" role="status">
          <p className="text-2xl mb-1" aria-hidden="true">
            {badge.emoji}
          </p>
          <p className="font-semibold text-green-900 dark:text-green-100">Нова значка: {badge.name}</p>
          <p className="text-sm text-green-800 dark:text-green-200 mt-1">{badge.description}</p>
        </div>
      )}
      {error && <p className="text-[#b91c1c] text-sm mt-2 text-center">{error}</p>}
    </div>
  );
}
