import Link from 'next/link';
import { WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <WifiOff size={64} className="text-gray-400 mb-4" />
      <h1 className="text-2xl font-bold mb-2">Няма връзка</h1>
      <p className="text-gray-600 mb-6 max-w-xs">
        Изглежда си офлайн. Провери интернет връзката и опитай отново. Страниците, които вече си отварял, работят и без мрежа. Картата и списъкът изискват връзка за актуални данни.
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
