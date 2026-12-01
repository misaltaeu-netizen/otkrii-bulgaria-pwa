'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Грешка при вход');
      } else {
        const from = new URLSearchParams(window.location.search).get('from');
        const target = from && from.startsWith('/') && !from.startsWith('//') ? from : '/';
        router.push(target);
        router.refresh();
      }
    } catch {
      setError('Мрежова грешка');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-[#ffe4e6] text-sm bg-red-950/35 border border-[#fecdd3]/40 rounded-lg px-3 py-2">{error}</p>
      )}
      <div>
        <label className="block text-sm font-medium mb-1 text-muted">Имейл</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="neon-input"
          placeholder="имейл@пример.bg"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-muted">Парола</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          className="neon-input"
          placeholder="Парола"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="neon-btn w-full py-3 disabled:opacity-50"
      >
        {loading ? 'Влизане...' : 'Влез'}
      </button>
    </form>
  );
}
