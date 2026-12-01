'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RotateCcw } from 'lucide-react';

export default function ResetVisitsButton() {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function reset() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/visits/reset', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setConfirming(false);
        router.refresh();
      } else {
        setError(data.error || 'Грешка');
      }
    } catch {
      setError('Мрежова грешка');
    } finally {
      setLoading(false);
    }
  }

  if (!confirming) {
    return (
      <button
        onClick={() => setConfirming(true)}
        className="w-full mt-6 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#fecdd3]/50 text-[#ffe4e6] text-sm font-medium active:scale-[0.98] transition-transform bg-red-950/30"
      >
        <RotateCcw size={16} />
        Нулирай посещенията
      </button>
    );
  }

  return (
    <div className="mt-6 p-4 bg-red-950/30 border border-[#fecdd3]/40 rounded-xl">
      <p className="text-sm text-[#ffe4e6] mb-3 text-center">
        Сигурен ли си? Всички твои посещения и точки ще бъдат изтрити. Това не може да се отмени.
      </p>
      {error && <p className="text-[#ffe4e6] text-xs text-center mb-2">{error}</p>}
      <div className="flex gap-2">
        <button
          onClick={() => setConfirming(false)}
          disabled={loading}
          className="neon-btn-ghost flex-1 py-2 text-sm"
        >
          Отказ
        </button>
        <button
          onClick={reset}
          disabled={loading}
          className="flex-1 py-2 rounded-lg bg-red-600 text-white text-sm font-medium disabled:opacity-60"
        >
          {loading ? 'Изтриване...' : 'Да, нулирай'}
        </button>
      </div>
    </div>
  );
}
