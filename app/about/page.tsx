import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, MapPin, Smartphone, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'За приложението | Открий България',
  description:
    'Открий България е PWA за 100-те национални туристически обекта. Събирай печати, трупай точки и значки.',
};

export default function AboutPage() {
  return (
    <main className="p-4 max-w-3xl mx-auto">
      <p className="text-sm font-medium text-muted mb-1">Информация</p>
      <h1 className="text-2xl font-black mb-5 neon-title">За приложението</h1>

      <div className="space-y-4 mb-6">
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-muted leading-relaxed">
            Открий България е прогресивно уеб приложение (PWA) за откриване на 100-те национални
            туристически обекта. Отбелязвай посещения на място, събирай печати в цифровата си
            книжка, трупай точки и отключвай значки.
          </p>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="font-bold mb-2 flex items-center gap-2">
            <MapPin size={18} className="text-primary" />
            Карта и списък
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Интерактивна карта с маркери и списък с филтри по категория, регион и статус. Гостите
            могат да разглеждат свободно.
          </p>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="font-bold mb-2 flex items-center gap-2">
            <Award size={18} className="text-primary" />
            Точки и значки
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            +10 точки за всяко посещение (с проверка, че си на по-малко от 2 км от мястото).
            Отключвай именувани значки до 100 обекта.
          </p>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="font-bold mb-2 flex items-center gap-2">
            <Smartphone size={18} className="text-primary" />
            PWA
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Инсталирай на телефона си. Работи и офлайн за вече посетени страници. Тъмна и светла
            тема.
          </p>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="font-bold mb-2 flex items-center gap-2">
            <Users size={18} className="text-primary" />
            Профил и класация
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Следи прогреса си, споделяй и виж топ 20 в класацията. Регионите показват напредъка ти
            по области.
          </p>
        </div>
      </div>

      <p className="text-sm text-muted text-center mb-4">
        Версия 1.18.1 · Списъкът е по „100 национални туристически обекта“ · Координатите са от
        OpenStreetMap
      </p>

      <div className="flex flex-col gap-2 items-center text-sm">
        <Link href="/" className="underline">
          Към картата
        </Link>
        <Link href="/privacy" className="underline text-muted">
          Политика за поверителност
        </Link>
        <a
          href="https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-muted"
        >
          GitHub
        </a>
      </div>
    </main>
  );
}
