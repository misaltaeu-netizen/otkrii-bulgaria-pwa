'use client';

import Link from 'next/link';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Вход</h1>
        <LoginForm />
        <p className="text-center text-sm mt-4 text-gray-600">
          Нямаш акаунт?{' '}
          <Link href="/register" className="text-primary font-medium">
            Регистрирай се
          </Link>
        </p>
      </div>
    </main>
  );
}
