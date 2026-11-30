export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export type InstallPlatform = 'ios-safari' | 'ios-other' | 'android' | 'desktop';

type NavigatorLike = {
  userAgent?: string;
  platform?: string;
  maxTouchPoints?: number;
  standalone?: boolean;
};

type MediaTarget = {
  matchMedia?: (query: string) => { matches: boolean };
  navigator?: NavigatorLike;
};

const IOS_OTHER_BROWSER =
  /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|FBAN|FBAV|FBIOS|Instagram|Line\/|GSA\/|LinkedInApp|Twitter|YaBrowser|Brave|OPT\//i;

export function isStandaloneDisplay(target: MediaTarget): boolean {
  const nav = target.navigator;
  if (nav?.standalone === true) return true;
  if (typeof target.matchMedia === 'function') {
    if (target.matchMedia('(display-mode: standalone)').matches) return true;
    if (target.matchMedia('(display-mode: fullscreen)').matches) return true;
    if (target.matchMedia('(display-mode: minimal-ui)').matches) return true;
    if (target.matchMedia('(display-mode: window-controls-overlay)').matches) return true;
  }
  return false;
}

export function isIosDevice(nav: NavigatorLike): boolean {
  const ua = nav.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  // iPadOS 13+ often reports as a Mac with touch
  return nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1;
}

export function isAndroidDevice(nav: NavigatorLike): boolean {
  return /Android/i.test(nav.userAgent || '');
}

export function isMobileDevice(nav: NavigatorLike): boolean {
  if (isIosDevice(nav) || isAndroidDevice(nav)) return true;
  return /Mobile|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(nav.userAgent || '');
}

export function getInstallPlatform(nav: NavigatorLike): InstallPlatform {
  if (isIosDevice(nav)) {
    const ua = nav.userAgent || '';
    const isSafari = /Safari/i.test(ua) && /Version\//i.test(ua) && !IOS_OTHER_BROWSER.test(ua);
    return isSafari ? 'ios-safari' : 'ios-other';
  }
  if (isMobileDevice(nav)) return 'android';
  return 'desktop';
}

export function isAuthRoute(pathname: string | null | undefined): boolean {
  return pathname === '/login' || pathname === '/register';
}

/** Маршрути, на които показваме бутона за инсталация (PWA). */
export function isInstallPromptRoute(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (pathname === '/' || pathname === '/about' || pathname === '/regions') return true;
  if (pathname === '/login' || pathname === '/register') return true;
  if (pathname === '/places' || pathname.startsWith('/places/')) return true;
  return false;
}

export function shouldShowInstallButton(
  target: MediaTarget,
  hasNativePrompt: boolean,
  pathname: string | null | undefined
): boolean {
  if (!isInstallPromptRoute(pathname)) return false;
  if (isStandaloneDisplay(target)) return false;
  const nav = target.navigator || {};
  const platform = getInstallPlatform(nav);
  if (platform === 'desktop') return hasNativePrompt;
  return true;
}
