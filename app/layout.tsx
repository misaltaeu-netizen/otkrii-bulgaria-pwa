import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import ServiceWorker from '@/components/ServiceWorker';

export const metadata: Metadata = {
  title: 'Открий България',
  description: 'Откривай известни места в България, отбелязвай ги и трупай точки и значки',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Открий България',
  },
};

export const viewport: Viewport = {
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <link rel="icon" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-screen pb-20">
        {children}
        <Navbar />
        <ServiceWorker />
      </body>
    </html>
  );
}