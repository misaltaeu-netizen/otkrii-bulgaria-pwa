'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, List, User, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: '/', label: 'Карта', icon: Map },
    { href: '/places', label: 'Места', icon: List },
    { href: '/profile', label: 'Профил', icon: User },
  ];

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  if (pathname === '/login' || pathname === '/register') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-lg mx-auto flex justify-around py-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center px-3 py-1 text-xs ${
              pathname === href ? 'text-primary' : 'text-gray-500'
            }`}
          >
            <Icon size={22} />
            <span className="mt-0.5">{label}</span>
          </Link>
        ))}
        <button
          onClick={logout}
          className="flex flex-col items-center px-3 py-1 text-xs text-gray-500"
        >
          <LogOut size={22} />
          <span className="mt-0.5">Изход</span>
        </button>
      </div>
    </nav>
  );
}
