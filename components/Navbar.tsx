'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, List, User, Trophy } from 'lucide-react';

const links = [
  { href: '/', label: 'Карта', icon: Map },
  { href: '/places', label: 'Места', icon: List },
  { href: '/leaderboard', label: 'Класация', icon: Trophy },
  { href: '/profile', label: 'Профил', icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  if (pathname === '/login' || pathname === '/register') return null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-nav"
      aria-label="Основна навигация"
    >
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors min-w-[64px] ${
                active ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
