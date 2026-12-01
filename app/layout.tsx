import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import ServiceWorker from '@/components/ServiceWorker';
import InstallPrompt from '@/components/InstallPrompt';
import ThemeToggle from '@/components/ThemeToggle';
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
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#16a34a" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen pb-24 antialiased">
        <div className="fixed top-3 right-3 z-40">
          <ThemeToggle />
        </div>
        {children}
        <Navbar />
        <ServiceWorker />
        <InstallPrompt />
      </body>
    </html>
  );
}
