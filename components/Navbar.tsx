'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, List, User, LogOut } from 'lucide-react';
import { clsx } from 'clsx';

const links = [
  { href: '/', label: 'Карта', icon: Map },
  { href: '/places', label: 'Места', icon: List },
  { href: '/profile', label: 'Профил', icon: User },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-lg mx-auto flex justify-around">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex flex-col items-center py-2 px-4 text-xs',
              pathname === href ? 'text-primary' : 'text-gray-500'
            )}
          >
            <Icon size={24} />
            <span className="mt-1">{label}</span>
          </Link>
        ))}
        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="flex flex-col items-center py-2 px-4 text-xs text-gray-500"
          >
            <LogOut size={24} />
            <span className="mt-1">Изход</span>
          </button>
        </form>
      </div>
    </nav>
  );
}
