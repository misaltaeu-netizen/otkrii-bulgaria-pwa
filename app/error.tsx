'use client';

import { useEffect } from 'react';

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
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Нещо се обърка</h1>
      <p className="text-gray-600 mb-6">Опитай отново или се върни към началото.</p>
      <button
        onClick={reset}
        className="bg-primary text-white px-6 py-3 rounded-xl font-medium"
      >
        Опитай пак
      </button>
    </main>
  );
}
