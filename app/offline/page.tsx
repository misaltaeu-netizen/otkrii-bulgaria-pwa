import Link from 'next/link';
import { WifiOff, Map, List } from 'lucide-react';

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gray-50 dark:bg-slate-900">
      <WifiOff size={64} className="text-gray-400 mb-4" />
      <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Няма връзка</h1>
      <p className="text-gray-600 dark:text-slate-300 mb-4 max-w-xs leading-relaxed">
        Изглежда си офлайн. Провери интернет връзката и опитай отново.
      </p>
      <p className="text-sm text-gray-500 dark:text-slate-400 mb-6 max-w-xs">
        Страниците, които вече си отварял, работят и без мрежа. Картата и списъкът изискват връзка за актуални данни.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Link
          href="/"
          className="bg-primary text-white px-6 py-3 rounded-xl font-medium active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <Map size={18} />
          Опитай картата пак
        </Link>
        <Link
          href="/places"
          className="border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 px-6 py-3 rounded-xl font-medium active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <List size={18} />
          Към списъка
        </Link>
      </div>
    </main>
  );
}
