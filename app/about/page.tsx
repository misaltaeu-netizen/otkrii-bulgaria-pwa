import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, MapPin, Smartphone, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'За приложението',
  description: 'Открий България – PWA за 100 национални туристически обекта. Събирай печати, трупай точки и значки.',
};

export default function AboutPage() {
  return (
    <main className="p-4 max-w-2xl mx-auto pb-24">
      <h1 className="text-2xl font-black mb-4 neon-title">За приложението</h1>

      <p className="text-muted mb-6 leading-relaxed">
        Открий България е прогресивно уеб приложение (PWA) за откриване на 100-те национални
        туристически обекта. Отбелязвай посещения на място, събирай печати в цифровата си
        книжка, трупай точки и отключвай значки.
      </p>

      <div className="grid gap-4 mb-8">
        <div className="glass rounded-2xl p-4 flex gap-3">
          <MapPin className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">Карта и списък</h2>
            <p className="text-sm text-muted">
              Интерактивна карта с маркери и списък с филтри по категория, регион и статус.
              Гостите могат да разглеждат свободно.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex gap-3">
          <Award className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">Точки и значки</h2>
            <p className="text-sm text-muted">
              +10 точки за всяко посещение (с проверка, че си на по-малко от 2 км от мястото).
              Отключвай именувани значки до 100 обекта.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex gap-3">
          <Smartphone className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">PWA</h2>
            <p className="text-sm text-muted">
              Инсталирай на телефона си. Работи и офлайн за вече посетени страници. Тъмна и
              светла тема.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex gap-3">
          <Users className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">Профил и класация</h2>
            <p className="text-sm text-muted">
              Следи прогреса си, споделяй и виж топ 20 в класацията. Регионите показват
              напредъка ти по области.
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted text-center mb-4">
        Версия 1.19.0 · Списъкът е по „100 национални туристически обекта“ · Координатите са от OpenStreetMap
      </p>

      <div className="flex flex-col gap-2 items-center text-sm">
        <Link href="/" className="underline">
          Към картата
        </Link>
        <Link href="/privacy" className="underline text-muted">
          Поверителност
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
