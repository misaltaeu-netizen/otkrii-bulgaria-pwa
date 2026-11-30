import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-3xl font-black mb-2 neon-title">Не е намерено</h1>
      <p className="text-muted mb-6">Страницата, която търсиш, не съществува.</p>
      <Link href="/" className="neon-btn px-6 py-3">
        Към началото
      </Link>
    </main>
  );
}
