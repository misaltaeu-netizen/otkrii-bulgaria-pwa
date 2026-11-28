import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import ServiceWorker from '@/components/ServiceWorker';
import InstallPrompt from '@/components/InstallPrompt';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://otkrii-bulgaria.vercel.app';

export const metadata: Metadata = {
  title: {
    default: 'Открий България',
    template: '%s | Открий България',
  },
  description: 'Откривай известни места в България, отбелязвай ги и трупай точки и значки. PWA за пътешественици.',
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
    description: 'Откривай известни места в България, отбелязвай ги и трупай точки и значки',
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
    description: 'Откривай известни места в България и трупай точки и значки',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <link rel="icon" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#16a34a" />
      </head>
      <body className="min-h-screen">
        {children}
        <Navbar />
        <ServiceWorker />
        <InstallPrompt />
      </body>
    </html>
  );
}
