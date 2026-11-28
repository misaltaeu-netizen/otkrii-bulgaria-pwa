'use client';

import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { BeforeInstallPromptEvent } from '@/lib/pwa';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show after a short delay so it doesn't interrupt immediately
      setTimeout(() => setShow(true), 2000);
    };
    window.addEventListener('beforeinstallprompt', handler as EventListener);
    return () => window.removeEventListener('beforeinstallprompt', handler as EventListener);
  }, []);

  if (!show || !deferredPrompt) return null;

  async function install() {
    const promptEvent = deferredPrompt;
    if (!promptEvent) return;
    await promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') setShow(false);
    setDeferredPrompt(null);
  }

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 flex items-center gap-3 animate-in slide-in-from-bottom-4">
      <div className="flex-1">
        <p className="font-semibold text-sm">Инсталирай Открий България</p>
        <p className="text-xs text-gray-500">Добави като приложение за бърз достъп</p>
      </div>
      <button
        onClick={install}
        className="bg-primary text-white p-2.5 rounded-xl active:scale-95"
        aria-label="Инсталирай"
      >
        <Download size={18} />
      </button>
      <button
        onClick={() => setShow(false)}
        className="p-2 text-gray-400 active:scale-95"
        aria-label="Затвори"
      >
        <X size={18} />
      </button>
    </div>
  );
}
