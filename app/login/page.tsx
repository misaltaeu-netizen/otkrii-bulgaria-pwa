import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import LoginForm from '@/components/LoginForm';

export default async function LoginPage() {
  const user = await getSession();
  if (user) redirect('/');

  return (
    <main className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Вход</h1>
      <LoginForm />
      <p className="mt-4 text-center text-sm">
        Нямаш акаунт?{' '}
        <Link href="/register" className="text-primary underline">
          Регистрирай се
        </Link>
      </p>
    </main>
  );
}
