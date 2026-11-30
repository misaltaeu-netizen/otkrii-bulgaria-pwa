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
        className={`w-full py-3 rounded-xl font-medium text-white ${
          visited ? 'bg-green-500' : 'bg-primary'
        } disabled:opacity-70 active:scale-[0.98] transition-transform`}
      >
        {visited
          ? '✓ Бях тук (+10 точки)'
          : loading
            ? 'Проверка на местоположението...'
            : 'Бях тук'}
      </button>
      {!visited && (
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 text-center">
          За да отбележиш посещение, трябва да си на по-малко от {MAX_VISIT_DISTANCE_KM} км от
          мястото.
        </p>
      )}
      {success && (
        <p className="text-green-600 dark:text-green-400 text-sm mt-2 text-center font-medium">
          Поздравления! +10 точки добавени.
        </p>
      )}
      {badge && (
        <div
          className="mt-3 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-center"
          role="status"
        >
          <p className="text-2xl mb-1" aria-hidden="true">
            {badge.emoji}
          </p>
          <p className="font-semibold text-amber-900 dark:text-amber-100">
            Нова значка: {badge.name}
          </p>
          <p className="text-xs text-amber-800/80 dark:text-amber-200/80 mt-1">
            {badge.description}
          </p>
        </div>
      )}
      {error && (
        <p className="text-red-500 dark:text-red-400 text-sm mt-2 text-center">{error}</p>
      )}
    </div>
  );
}
