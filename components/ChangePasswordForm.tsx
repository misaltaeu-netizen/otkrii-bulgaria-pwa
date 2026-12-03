'use client';

import { useState } from 'react';

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    if (newPassword !== confirm) {
      setError('Новите пароли не съвпадат');
      return;
    }
    if (newPassword.length < 6) {
      setError('Паролата трябва да е поне 6 символа');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/profile/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Грешка');
      } else {
        setMessage('Паролата е сменена успешно');
        setCurrentPassword('');
        setNewPassword('');
        setConfirm('');
      }
    } catch {
      setError('Грешка при свързване');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-4 space-y-3">
      <h3 className="font-semibold">Смени парола</h3>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {message && <p className="text-sm text-green-600">{message}</p>}
      <input
        type="password"
        placeholder="Текуща парола"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        className="w-full rounded-xl border px-3 py-2 text-sm dark:bg-gray-800"
        required
      />
      <input
        type="password"
        placeholder="Нова парола (мин. 6)"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        className="w-full rounded-xl border px-3 py-2 text-sm dark:bg-gray-800"
        required
        minLength={6}
      />
      <input
        type="password"
        placeholder="Потвърди новата парола"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        className="w-full rounded-xl border px-3 py-2 text-sm dark:bg-gray-800"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="neon-btn w-full py-2 text-sm"
      >
        {loading ? 'Запазване...' : 'Смени паролата'}
      </button>
    </form>
  );
}
