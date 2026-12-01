'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, List, MapPin, Trophy, User } from 'lucide-react';

const links = [
  { href: '/', label: 'Карта', icon: Map },
  { href: '/places', label: 'Места', icon: List },
  { href: '/regions', label: 'Региони', icon: MapPin },
  { href: '/leaderboard', label: 'Класация', icon: Trophy },
  { href: '/profile', label: 'Профил', icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  if (pathname === '/login' || pathname === '/register') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 nav-shell safe-area-nav" aria-label="Основна навигация">
      <div className="flex justify-around items-center h-16 max-w-3xl mx-auto px-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 text-xs font-medium min-w-0 flex-1 min-h-11 ${
                active ? 'nav-active' : 'text-muted'
              }`}
            >
              <Icon size={22} aria-hidden="true" />
              <span className="truncate max-w-full">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
