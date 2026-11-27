import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import RegisterForm from '@/components/RegisterForm';

export default async function RegisterPage() {
  const user = await getSession();
  if (user) redirect('/');

  return (
    <main className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Регистрация</h1>
      <RegisterForm />
      <p className="mt-4 text-center text-sm">
        Вече имаш акаунт?{' '}
        <Link href="/login" className="text-primary underline">
          Влез
        </Link>
      </p>
    </main>
  );
}
