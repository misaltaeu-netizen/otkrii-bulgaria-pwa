'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Паролата трябва да е поне 6 символа');
      return;
    }
    if (password !== confirm) {
      setError('Паролите не съвпадат');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Грешка при регистрация');
      } else {
        router.push('/');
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
        <label className="block text-sm font-medium mb-1 text-muted">Име (по желание)</label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          maxLength={40}
          className="neon-input"
          placeholder="Как да те наричаме"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-muted">Парола (мин. 6 символа)</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          className="neon-input"
          placeholder="Парола"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-muted">Потвърди парола</label>
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          className="neon-input"
          placeholder="Потвърди парола"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="neon-btn w-full py-3 disabled:opacity-50"
      >
        {loading ? 'Регистрация...' : 'Създай акаунт'}
      </button>
    </form>
  );
}
