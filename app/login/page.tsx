'use client';

import Link from 'next/link';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-2">Вход</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Добре дошъл в Открий България
        </p>
        <LoginForm />
        <p className="text-center text-sm mt-4 text-gray-600">
          Нямаш акаунт?{' '}
          <Link href="/register" className="text-primary font-medium">
            Регистрирай се
          </Link>
        </p>
        <p className="text-center text-sm mt-3">
          <Link href="/" className="text-gray-500 underline underline-offset-2">
            Разгледай като гост
          </Link>
        </p>
      </div>
    </main>
  );
}
