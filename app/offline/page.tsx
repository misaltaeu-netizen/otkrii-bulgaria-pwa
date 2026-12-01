import Link from 'next/link';
import { WifiOff, Map, List } from 'lucide-react';

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <WifiOff size={64} className="text-primary mb-4" />
      <h1 className="text-2xl font-black mb-2 neon-title">Няма връзка</h1>
      <p className="text-muted mb-2 max-w-xs">
        Изглежда си офлайн. Провери интернет връзката и опитай отново.
      </p>
      <p className="text-sm text-muted mb-6 max-w-xs">
        Страниците, които вече си отварял, работят и без мрежа. Картата и списъкът изискват връзка за актуални данни.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Link href="/" className="neon-btn px-6 py-3 gap-2">
          <Map size={18} />
          Опитай картата пак
        </Link>
        <Link href="/places" className="neon-btn-ghost px-6 py-3 gap-2">
          <List size={18} />
          Към списъка
        </Link>
      </div>
    </main>
  );
}
