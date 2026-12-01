import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, MapPin, Smartphone, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'За приложението',
  description: 'Какво е Открий България и как работи.',
};

export default function AboutPage() {
  return (
    <main className="p-4 max-w-lg mx-auto pb-8">
      <h1 className="text-2xl font-bold mb-4 text-center">За Открий България</h1>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700 mb-4 space-y-4">
        <p className="text-gray-700 dark:text-slate-200 leading-relaxed">
          <strong>Открий България</strong> е безплатно прогресивно уеб приложение (PWA) за откриване на 100 известни места в България. 
          Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и събирай значки.
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-800 dark:text-slate-200">
          <div className="flex items-start gap-2">
            <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Интерактивна карта с маркери</span>
          </div>
          <div className="flex items-start gap-2">
            <Award className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Точки и именувани значки</span>
          </div>
          <div className="flex items-start gap-2">
            <Smartphone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Работи offline като PWA</span>
          </div>
          <div className="flex items-start gap-2">
            <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Класация и профил</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
          Всяко място има описание от българската Уикипедия, проверени координати и AI илюстрация. 
          Отбележи посещение само когато си на по-малко от 2 км от мястото — за да гарантираме, че наистина си бил там.
        </p>

        <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
          Приложението работи и като гост — можеш да разглеждаш картата, списъка и детайлите без акаунт. 
          За да трупаш точки и значки, регистрирай се безплатно.
        </p>
      </div>

      <p className="text-center text-xs text-gray-400 dark:text-slate-500">
        Версия 1.1.32 · Данните са от българската Уикипедия · Илюстрациите са AI-генерирани
      </p>

      <p className="text-center mt-4">
        <Link href="/" className="text-sm text-primary font-medium hover:underline">
          ← Към картата
        </Link>
        {' · '}
        <Link href="/privacy" className="text-sm text-primary font-medium hover:underline">
          Поверителност
        </Link>
      </p>
    </main>
  );
}
