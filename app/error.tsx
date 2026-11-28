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
      <h1 className="text-2xl font-bold mb-2">Нещо се обърка</h1>
      <p className="text-gray-600 mb-6 max-w-xs">
        Възникна неочаквана грешка. Опитай отново или се върни към началото.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={reset}
          className="bg-primary text-white px-6 py-3 rounded-xl font-medium active:scale-95 transition-transform"
        >
          Опитай пак
        </button>
        <Link
          href="/"
          className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium active:bg-gray-50"
        >
          Към началото
        </Link>
      </div>
    </main>
  );
}
