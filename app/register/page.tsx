'use client';

import Link from 'next/link';
import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Регистрация</h1>
        <RegisterForm />
        <p className="text-center text-sm mt-4 text-gray-600">
          Вече имаш акаунт?{' '}
          <Link href="/login" className="text-primary font-medium">
            Влез
          </Link>
        </p>
      </div>
    </main>
  );
}
