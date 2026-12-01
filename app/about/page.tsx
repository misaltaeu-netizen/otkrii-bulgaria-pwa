import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, MapPin, Smartphone, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'За приложението',
  description: 'Какво е Открий България и как се събират печатите.',
};

export default function AboutPage() {
  return (
    <main className="p-4 max-w-3xl mx-auto pb-8 fade-up">
      <h1 className="text-2xl font-black mb-4 text-center neon-title">За Открий България</h1>

<div className="glass rounded-2xl p-5 mb-4 space-y-4">
        <p className="leading-relaxed">
          <strong>Открий България</strong> е безплатно прогресивно уеб приложение за движението „Опознай
          България – 100 национални туристически обекта“. Всеки обект има име, област, кратко описание и
          място на картата. Събраният печат отбелязва, че си бил там.
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-start gap-2">
            <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Карта със 100-те обекта</span>
          </div>
          <div className="flex items-start gap-2">
            <Award className="w-5 h-5 text-neon-green mt-0.5 shrink-0" />
            <span>Печати, точки и значки</span>
          </div>
          <div className="flex items-start gap-2">
            <Smartphone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Работи offline като PWA</span>
          </div>
          <div className="flex items-start gap-2">
            <Users className="w-5 h-5 text-neon-green mt-0.5 shrink-0" />
            <span>Класация и профил</span>
          </div>
        </div>

<p className="text-muted text-sm leading-relaxed">
          Номерата 1–100 следват основния списък на движението. Печатът в приложението се събира с „Събери
          печата“, когато си на по-малко от 2 км от обекта. Бронзова, сребърна и златна степен отключваш при
          25, 50 и 100 печата — както в книжката на БТС.
        </p>

        <p className="text-muted text-sm leading-relaxed">
          Приложението работи и като гост: картата, списъкът и детайлите са отворени без акаунт. За да трупаш
          печати и значки, регистрирай се безплатно. Има и превключвател за тъмен режим в горния десен ъгъл.
        </p>
      </div>

      <p className="text-center text-xs text-muted">
        Версия 1.2.5 · Списъкът е по „100 национални туристически обекта“ · Координатите са от OpenStreetMap
      </p>

      <p className="text-center mt-4">
        <Link href="/" className="text-sm text-primary font-medium">
          ← Към картата
        </Link>
        {' \u00b7 '}
        <Link href="/privacy" className="text-sm text-primary font-medium hover:underline">
          Поверителност
        </Link>
      </p>
    </main>
  );
}
