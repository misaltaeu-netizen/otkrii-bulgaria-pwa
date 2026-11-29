'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { BeforeInstallPromptEvent } from '@/lib/pwa';
import {
  getInstallPlatform,
  isAuthRoute,
  isStandaloneDisplay,
  shouldShowInstallButton,
  type InstallPlatform,
} from '@/lib/pwa';

type SheetKind = 'ios-safari' | 'ios-other' | 'android-fallback' | null;

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="M8 7l4-4 4 4" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  );
}

function HomeScreenIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );
}

export default function InstallPrompt() {
  const pathname = usePathname();
  const titleId = useId();
  const [visible, setVisible] = useState(false);
  const [platform, setPlatform] = useState<InstallPlatform>('desktop');
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [copied, setCopied] = useState(false);
  const onAuthScreen = isAuthRoute(pathname);
  const deferredPromptRef = useRef(deferredPrompt);
  deferredPromptRef.current = deferredPrompt;

  const refreshVisibility = useCallback((hasPrompt: boolean) => {
    setVisible(shouldShowInstallButton(window, hasPrompt, pathname));
    setPlatform(getInstallPlatform(window.navigator));
  }, [pathname]);

  useEffect(() => {
    if (isStandaloneDisplay(window)) {
      setVisible(false);
      return;
    }

    setPlatform(getInstallPlatform(window.navigator));
    refreshVisibility(Boolean(deferredPromptRef.current));

    const onPrompt = (event: Event) => {
      event.preventDefault();
      const promptEvent = event as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
      refreshVisibility(true);
    };

    const onInstalled = () => {
      setDeferredPrompt(null);
      setSheet(null);
      setVisible(false);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [refreshVisibility]);

  useEffect(() => {
    if (!onAuthScreen) setSheet(null);
  }, [onAuthScreen]);

  useEffect(() => {
    if (!visible) {
      document.body.style.removeProperty('--install-btn-space');
      return;
    }
    // Login/register have no bottom nav; keep space so the form is not covered.
    document.body.style.setProperty('--install-btn-space', '1.5rem');
    return () => {
      document.body.style.removeProperty('--install-btn-space');
    };
  }, [visible]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSheet(null);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [sheet]);

  if (!visible) return null;

  async function onInstallClick() {
    setCopied(false);
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (outcome === 'accepted') setVisible(false);
      return;
    }
    if (platform === 'ios-safari') {
      setSheet('ios-safari');
      return;
    }
    if (platform === 'ios-other') {
      setSheet('ios-other');
      return;
    }
    setSheet('android-fallback');
  }

  async function copyLink() {
    const url = window.location.origin + '/';
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Копирай линка и го отвори в Safari:', url);
    }
  }

  const bottomOffset = 'bottom-[max(0.75rem,env(safe-area-inset-bottom))]';

  return (
    <>
      <div className={`fixed left-0 right-0 z-[1100] px-4 ${bottomOffset}`}>
        <div className="max-w-lg mx-auto">
          <button
            type="button"
            onClick={onInstallClick}
            className="w-full min-h-14 rounded-2xl bg-[#14532d] text-white text-lg font-extrabold shadow-lg px-4 py-3.5 leading-tight active:scale-[0.99] active:bg-[#166534]"
          >
            Свали приложението
          </button>
        </div>
      </div>

      {sheet && (
        <div className="fixed inset-0 z-[1200] flex items-end justify-center">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Затвори"
            onClick={() => setSheet(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative w-full max-w-lg bg-white rounded-t-3xl px-5 pt-5 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" />

            {sheet === 'ios-safari' && (
              <>
                <h2 id={titleId} className="text-xl font-extrabold text-gray-900 mb-2 text-center">
                  Добави към началния екран
                </h2>
                <p className="text-sm text-gray-700 mb-4 text-center">
                  Apple не позволява инсталиране с едно натискане. Направи двете стъпки:
                </p>
                <ol className="space-y-3 mb-5">
                  <li className="flex gap-3 items-start">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14532d] text-white">
                      <ShareIcon className="h-6 w-6" />
                    </span>
                    <p className="text-sm text-gray-900 font-medium pt-2">
                      1. Натисни бутона Сподели (квадрат със стрелка нагоре) долу в Safari.
                    </p>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14532d] text-white">
                      <HomeScreenIcon className="h-6 w-6" />
                    </span>
                    <p className="text-sm text-gray-900 font-medium pt-2">
                      2. Избери „Добави към началния екран“ и после „Добави“.
                    </p>
                  </li>
                </ol>
                <div className="flex flex-col items-center pt-1 pb-2 text-[#14532d]" aria-hidden="true">
                  <p className="text-xs font-bold uppercase tracking-wide mb-1">Сподели е тук долу</p>
                  <svg viewBox="0 0 48 72" className="h-16 w-10 install-arrow-bounce">
                    <path
                      d="M24 4v48M10 40l14 20 14-20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </>
            )}

            {sheet === 'ios-other' && (
              <>
                <h2 id={titleId} className="text-xl font-extrabold text-gray-900 mb-2 text-center">
                  Отвори адреса в Safari
                </h2>
                <p className="text-sm text-gray-700 mb-4 text-center">
                  От този браузър не може да се сложи икона на началния екран. Копирай линка, отвори го в Safari и там натисни Сподели, после „Добави към началния екран“.
                </p>
                <button
                  type="button"
                  onClick={copyLink}
                  className="w-full min-h-14 rounded-2xl bg-[#14532d] text-white text-base font-extrabold px-4 py-3.5 mb-3 active:bg-[#166534]"
                >
                  {copied ? 'Копирано' : 'Копирай линка'}
                </button>
              </>
            )}

            {sheet === 'android-fallback' && (
              <>
                <h2 id={titleId} className="text-xl font-extrabold text-gray-900 mb-2 text-center">
                  Как да инсталираш
                </h2>
                <p className="text-sm text-gray-700 mb-4 text-center">
                  Отвори менюто на браузъра (трите точки) и избери „Инсталирай приложението“ или „Добавяне към началния екран“.
                </p>
              </>
            )}

            <button
              type="button"
              onClick={() => setSheet(null)}
              className="w-full min-h-12 rounded-2xl bg-gray-900 text-white text-base font-bold px-4 py-3 active:bg-black"
            >
              Разбрах
            </button>
          </div>
        </div>
      )}
    </>
  );
}
