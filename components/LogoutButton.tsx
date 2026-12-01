'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="w-full mt-4 min-h-11 py-3 rounded-xl border border-[#fecaca] text-[#991b1b] font-medium bg-[#fef2f2] disabled:opacity-50"
    >
      {loading ? 'Излизане...' : 'Изход'}
    </button>
  );
}
