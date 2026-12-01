'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MAX_VISIT_DISTANCE_KM } from '@/lib/geo';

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
    try {
      let position: GeolocationPosition;
      try {
        position = await getPosition();
      } catch (geoErr) {
        const code = geoErr && typeof geoErr === 'object' && 'code' in geoErr ? (geoErr as GeolocationPositionError).code : null;
        if (code === 1) {
          setError('Разреши достъп до местоположението, за да потвърдим, че наистина си на мястото (до 2 км).');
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

  const sparks = [
  { x: '-42px', y: '-26px' },
  { x: '-18px', y: '-36px' },
  { x: '8px', y: '-32px' },
  { x: '36px', y: '-22px' },
  { x: '28px', y: '-8px' },
  { x: '-32px', y: '-6px' },
];

return (
    <div className={success ? 'stamp-celebrate' : undefined}>
      <button
        onClick={markVisited}
        disabled={visited || loading}
        className={`w-full py-3 ${visited ? 'neon-btn-green' : 'neon-btn neon-btn-live'} ${
          success ? 'celebrate-pop' : ''
        } disabled:opacity-70`}
      >
        {visited ? 'Печатът е събран · +10 точки' : loading ? 'Проверка на местоположението...' : 'Събери печата'}
      </button>
      {success && (
        <div className="stamp-burst" aria-hidden="true">
          {sparks.map((spark) => (
            <span key={spark.x} style={{ ['--x' as string]: spark.x, ['--y' as string]: spark.y }} />
          ))}
        </div>
      )}
      {!visited && (
        <p className="text-xs text-muted mt-2 text-center">
          За да събереш печата, трябва да си на по-малко от {MAX_VISIT_DISTANCE_KM} км от мястото.
        </p>
      )}
      {success && (
        <p className="text-neon-green text-sm mt-2 text-center font-medium celebrate-pop">
          Поздравления! Печатът е в книжката. +10 точки.
        </p>
      )}
      {error && <p className="text-[#ffe4e6] text-sm mt-2 text-center">{error}</p>}
    </div>
  );
}
