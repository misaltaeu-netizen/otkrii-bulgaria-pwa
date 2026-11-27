import Link from 'next/link';

export default function OfflinePage() {
  return (
    <main className="p-4 max-w-lg mx-auto min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold mb-3">Няма интернет</h1>
      <p className="text-gray-600 mb-6">
        Изглежда си офлайн. Провери връзката и опитай отново.
      </p>
      <Link
        href="/"
        className="bg-primary text-white px-6 py-3 rounded-xl font-medium"
      >
        Опитай пак
      </Link>
    </main>
  );
}
