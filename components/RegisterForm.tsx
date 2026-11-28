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
        <p className="text-red-500 text-sm bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}
      <div>
        <label className="block text-sm font-medium mb-1">Имейл</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="имейл@пример.bg"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Име (по желание)</label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          maxLength={40}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Как да те наричаме"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Парола (мин. 6 символа)</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Парола"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Потвърди парола</label>
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Потвърди парола"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white font-medium py-3 rounded-xl active:bg-primary-dark disabled:opacity-50"
      >
        {loading ? 'Регистрация...' : 'Създай акаунт'}
      </button>
    </form>
  );
}
