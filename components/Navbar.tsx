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
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 z-50 safe-area-nav"
      aria-label="Основна навигация"
    >
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium transition-colors min-w-0 flex-1 ${
                active ? 'text-primary' : 'text-gray-500 dark:text-slate-400'
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              <span className="truncate max-w-full">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}