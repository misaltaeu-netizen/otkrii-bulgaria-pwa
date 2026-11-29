'use client';

import { useEffect } from 'react';

const RELOAD_GUARD = 'otkrii-sw-reloaded';

export default function ServiceWorker() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const reloadOnce = () => {
      try {
        if (sessionStorage.getItem(RELOAD_GUARD) === '1') return;
        sessionStorage.setItem(RELOAD_GUARD, '1');
      } catch {
        /* sessionStorage може да е недостъпен; все пак презареждаме */
      }
      window.location.reload();
    };

    const onControllerChange = () => reloadOnce();
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (data && data.type === 'SW_UPDATED') reloadOnce();
    };

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    navigator.serviceWorker.addEventListener('message', onMessage);

    const checkForUpdates = () => {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => {
          regs.forEach((reg) => {
            reg.update().catch(() => {});
          });
        })
        .catch(() => {});
    };

    const start = async () => {
      const registration = await navigator.serviceWorker.register('/service-worker.js', {
        updateViaCache: 'none',
      });

      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        regs.map((reg) => {
          const script =
            reg.active?.scriptURL ||
            reg.waiting?.scriptURL ||
            reg.installing?.scriptURL ||
            '';
          if (script.endsWith('/sw.js')) return reg.unregister();
          return Promise.resolve(false);
        })
      );

      await registration.update().catch(() => {});
    };

    start().catch(() => {});

    const onVisible = () => {
      if (document.visibilityState === 'visible') checkForUpdates();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', checkForUpdates);

    const clearGuard = window.setTimeout(() => {
      try {
        sessionStorage.removeItem(RELOAD_GUARD);
      } catch {
        /* ignore */
      }
    }, 4000);

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      navigator.serviceWorker.removeEventListener('message', onMessage);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', checkForUpdates);
      window.clearTimeout(clearGuard);
    };
  }, []);

  return null;
}
