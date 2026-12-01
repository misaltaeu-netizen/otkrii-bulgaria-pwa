'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DisplayNameEditor({ initialName }: { initialName: string | null }) {
  const [name, setName] = useState(initialName || '');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function save() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayName: name }),
      });
      if (res.ok) {
        setEditing(false);
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Грешка');
      }
    } catch {
      setError('Мрежова грешка');
    } finally {
      setLoading(false);
    }
  }

  if (!editing) {
    return (
      <div className="flex items-center gap-2">
        <p className="font-medium">{initialName || 'Без име'}</p>
        <button
          onClick={() => setEditing(true)}
          className="text-xs text-primary"
        >
          промени
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={40}
        className="neon-input text-sm py-2"
        placeholder="Твоето име"
        autoFocus
      />
      {error && <p className="text-[#991b1b] text-sm">{error}</p>}
      <div className="flex gap-2">
        <button
          onClick={save}
          disabled={loading}
          className="neon-btn text-xs px-3 py-1.5 disabled:opacity-50"
        >
          {loading ? '...' : 'Запази'}
        </button>
        <button
          onClick={() => { setEditing(false); setName(initialName || ''); setError(''); }}
          className="neon-btn-ghost text-xs px-3 py-1.5"
        >
          Отказ
        </button>
      </div>
    </div>
  );
}
