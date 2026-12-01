'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-black mb-2 neon-title">Нещо се обърка</h1>
      <p className="text-muted mb-6 max-w-xs">
        Възникна неочаквана грешка. Опитай отново или се върни към началото.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button onClick={reset} className="neon-btn px-6 py-3">
          Опитай пак
        </button>
        <Link href="/" className="neon-btn-ghost px-6 py-3 text-center">
          Към началото
        </Link>
      </div>
    </main>
  );
}
