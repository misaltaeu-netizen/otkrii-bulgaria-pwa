import Link from 'next/link';

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="text-5xl mb-4">📡</div>
      <h1 className="text-2xl font-bold mb-2">Няма връзка</h1>
      <p className="text-gray-600 mb-6 max-w-xs">
        Изглежда си офлайн. Провери интернет връзката и опитай отново.
      </p>
      <Link
        href="/"
        className="bg-primary text-white px-6 py-3 rounded-xl font-medium active:scale-95 transition-transform"
      >
        Опитай пак
      </Link>
    </main>
  );
}
