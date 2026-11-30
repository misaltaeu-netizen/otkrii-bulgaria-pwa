'use client';

import Link from 'next/link';
import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm glass rounded-3xl p-6 fade-up">
        <p className="text-[11px] tracking-[0.18em] uppercase text-primary text-center mb-1">100 печата</p>
        <h1 className="text-2xl font-black text-center mb-2 neon-title">Регистрация</h1>
        <p className="text-sm text-muted text-center mb-6">Създай акаунт и започни книжката с печати</p>
        <RegisterForm />
        <p className="text-center text-sm mt-4 text-muted">
          Вече имаш акаунт?{' '}
          <Link href="/login" className="text-primary font-medium">
            Влез
          </Link>
        </p>
        <p className="text-center text-sm mt-3">
          <Link href="/" className="text-muted underline underline-offset-2">
            Разгледай като гост
          </Link>
        </p>
      </div>
    </main>
  );
}
