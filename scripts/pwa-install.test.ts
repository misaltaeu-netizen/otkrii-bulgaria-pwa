import assert from 'node:assert/strict';

import {
  getInstallPlatform,
  isAndroidDevice,
  isAuthRoute,
  isInstallPromptRoute,
  isIosDevice,
  isMobileDevice,
  isStandaloneDisplay,
  shouldShowInstallButton,
} from '../lib/pwa';

const safariIphone = {
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  platform: 'iPhone',
  maxTouchPoints: 5,
};

const chromeIos = {
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1',
  platform: 'iPhone',
  maxTouchPoints: 5,
};

const firefoxIos = {
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/133.0 Mobile/15E148 Safari/605.1.15',
  platform: 'iPhone',
  maxTouchPoints: 5,
};

const facebookIos = {
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBDV/iPhone15,2;FBMD/iPhone]',
  platform: 'iPhone',
  maxTouchPoints: 5,
};

const androidChrome = {
  userAgent:
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  platform: 'Linux armv8l',
  maxTouchPoints: 5,
};

const desktopChrome = {
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  platform: 'Win32',
  maxTouchPoints: 0,
};

const ipadOs = {
  userAgent:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  platform: 'MacIntel',
  maxTouchPoints: 5,
};

assert.equal(isIosDevice(safariIphone), true);
assert.equal(isIosDevice(androidChrome), false);
assert.equal(isIosDevice(ipadOs), true);
assert.equal(isAndroidDevice(androidChrome), true);
assert.equal(isAndroidDevice(safariIphone), false);
assert.equal(isMobileDevice(desktopChrome), false);
assert.equal(isMobileDevice(safariIphone), true);

assert.equal(getInstallPlatform(safariIphone), 'ios-safari');
assert.equal(getInstallPlatform(ipadOs), 'ios-safari');
assert.equal(getInstallPlatform(chromeIos), 'ios-other');
assert.equal(getInstallPlatform(firefoxIos), 'ios-other');
assert.equal(getInstallPlatform(facebookIos), 'ios-other');
assert.equal(getInstallPlatform(androidChrome), 'android');
assert.equal(getInstallPlatform(desktopChrome), 'desktop');

assert.equal(
  isStandaloneDisplay({
    navigator: { ...safariIphone, standalone: true },
    matchMedia: () => ({ matches: false }),
  }),
  true
);

assert.equal(
  isStandaloneDisplay({
    navigator: { ...androidChrome, standalone: false },
    matchMedia: (query: string) => ({ matches: query.includes('display-mode: standalone') }),
  }),
  true
);

assert.equal(
  isStandaloneDisplay({
    navigator: { ...androidChrome, standalone: false },
    matchMedia: () => ({ matches: false }),
  }),
  false
);

const browserWindow = {
  navigator: safariIphone,
  matchMedia: () => ({ matches: false }),
};

assert.equal(isAuthRoute('/login'), true);
assert.equal(isAuthRoute('/register'), true);
assert.equal(isAuthRoute('/'), false);
assert.equal(isAuthRoute('/places'), false);
assert.equal(isAuthRoute('/places/rilski-manastir'), false);
assert.equal(isAuthRoute('/profile'), false);
assert.equal(isAuthRoute('/login?from=/profile'), false);

assert.equal(shouldShowInstallButton(browserWindow, false, '/login'), true);
assert.equal(shouldShowInstallButton(browserWindow, false, '/register'), true);
assert.equal(shouldShowInstallButton(browserWindow, false, '/'), true);
assert.equal(shouldShowInstallButton(browserWindow, false, '/places/starosel'), true);
assert.equal(shouldShowInstallButton(browserWindow, true, '/places'), true);
assert.equal(
  shouldShowInstallButton(
    { navigator: { ...safariIphone, standalone: true }, matchMedia: () => ({ matches: false }) },
    false,
    '/login'
  ),
  false
);
assert.equal(
  shouldShowInstallButton({ navigator: desktopChrome, matchMedia: () => ({ matches: false }) }, false, '/login'),
  false
);
assert.equal(
  shouldShowInstallButton({ navigator: desktopChrome, matchMedia: () => ({ matches: false }) }, true, '/login'),
  true
);
assert.equal(
  shouldShowInstallButton({ navigator: desktopChrome, matchMedia: () => ({ matches: false }) }, true, '/'),
  true
);
assert.equal(
  shouldShowInstallButton({ navigator: androidChrome, matchMedia: () => ({ matches: false }) }, false, '/login'),
  true
);
assert.equal(
  shouldShowInstallButton(
    {
      navigator: androidChrome,
      matchMedia: (query: string) => ({ matches: query.includes('display-mode: standalone') }),
    },
    true,
    '/login'
  ),
  false
);

assert.equal(isInstallPromptRoute('/'), true);
assert.equal(isInstallPromptRoute('/places'), true);
assert.equal(isInstallPromptRoute('/places/rilski-manastir'), true);
assert.equal(isInstallPromptRoute('/about'), true);
assert.equal(isInstallPromptRoute('/regions'), true);
assert.equal(isInstallPromptRoute('/profile'), false);
assert.equal(isInstallPromptRoute('/leaderboard'), false);
assert.equal(shouldShowInstallButton(browserWindow, false, '/profile'), false);
assert.equal(shouldShowInstallButton(browserWindow, false, '/leaderboard'), false);
assert.equal(shouldShowInstallButton(browserWindow, false, '/about'), true);
assert.equal(shouldShowInstallButton(browserWindow, false, '/regions'), true);

console.log('pwa-install tests passed');
