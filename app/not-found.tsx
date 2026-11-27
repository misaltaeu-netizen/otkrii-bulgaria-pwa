import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-3xl font-bold mb-2">Не е намерено</h1>
      <p className="text-gray-600 mb-6">Страницата, която търсиш, не съществува.</p>
      <Link href="/" className="bg-primary text-white px-6 py-3 rounded-xl font-medium">
        Към началото
      </Link>
    </main>
  );
}
