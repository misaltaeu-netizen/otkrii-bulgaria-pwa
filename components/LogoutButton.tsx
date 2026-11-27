'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="w-full py-3 rounded-xl border border-red-300 text-red-600 font-medium hover:bg-red-50 disabled:opacity-50"
    >
      {loading ? 'Излизане...' : 'Изход'}
    </button>
  );
}
