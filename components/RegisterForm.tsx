'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      body: formData,
    });
    if (res.ok) {
      router.push('/');
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error || 'Грешка при регистрация');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div>
        <label className="block text-sm font-medium">Имейл</label>
        <input
          name="email"
          type="email"
          required
          className="w-full border rounded px-3 py-2 mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Парола (мин. 6 символа)</label>
        <input
          name="password"
          type="password"
          minLength={6}
          required
          className="w-full border rounded px-3 py-2 mt-1"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded font-medium"
      >
        Регистрирай се
      </button>
    </form>
  );
}
