'use client';

import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export default function OnlineStatus() {
  const [online, setOnline] = useState(true);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const isOnline = navigator.onLine;
      setOnline(isOnline);
      setShow(!isOnline);
      if (!isOnline) {
        // Auto-hide after a while if it comes back, but keep visible while offline
      }
    };

    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);

    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 px-4 py-2 rounded-full glass shadow-lg text-sm font-medium border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
    >
      <WifiOff size={16} />
      <span>Няма интернет връзка</span>
    </div>
  );
}
