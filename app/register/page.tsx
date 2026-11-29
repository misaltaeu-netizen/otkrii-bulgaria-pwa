'use client';

import Link from 'next/link';
import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-2">Регистрация</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Създай акаунт и започни да откриваш България
        </p>
        <RegisterForm />
        <p className="text-center text-sm mt-4 text-gray-600">
          Вече имаш акаунт?{' '}
          <Link href="/login" className="text-primary font-medium">
            Влез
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
