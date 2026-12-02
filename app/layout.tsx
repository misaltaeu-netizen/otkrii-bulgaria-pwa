import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import ServiceWorker from '@/components/ServiceWorker';
import InstallPrompt from '@/components/InstallPrompt';
import ThemeToggle from '@/components/ThemeToggle';
import OnlineStatus from '@/components/OnlineStatus';
import { getAppUrl } from '@/lib/app-url';

const APP_URL = getAppUrl();

export const metadata: Metadata = {
  title: {
    default: 'Открий България',
    template: '%s | Открий България',
  },
  description: '100 национални туристически обекта. Събирай печати, откривай местата на картата и трупай точки. PWA за пътешественици.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Открий България',
  },
  openGraph: {
    type: 'website',
    locale: 'bg_BG',
    url: APP_URL,
    title: 'Открий България',
    description: '100 национални туристически обекта. Събирай печати и откривай България.',
    siteName: 'Открий България',
    images: [
      {
        url: `${APP_URL}/icon-512.png`,
        width: 512,
        height: 512,
        alt: 'Открий България',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Открий България',
    description: '100 национални туристически обекта. Събирай печати и откривай България.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#16a34a' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1419' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('otkrii-theme');
    if (t !== 'dark' && t !== 'light') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#16a34a" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0f1419" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="min-h-screen pb-24 antialiased">
        <div className="fixed top-3 right-3 z-[60]">
          <ThemeToggle />
        </div>
        {children}
        <Navbar />
        <ServiceWorker />
        <OnlineStatus />
        <InstallPrompt />
      </body>
    </html>
  );
}
