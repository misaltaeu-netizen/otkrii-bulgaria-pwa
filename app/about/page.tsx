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
            <h2 className="font-bold mb-1">Печати и значки</h2>
            <p className="text-sm text-muted">
              Отбележи „Бях тук“, когато си на място. Трупай точки и отключвай именувани значки до всичките 100 места.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex gap-3">
          <Smartphone className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">PWA</h2>
            <p className="text-sm text-muted">
              Инсталира се на телефона, работи офлайн и има тъмна/светла тема.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex gap-3">
          <Users className="text-primary shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-bold mb-1">Класация и региони</h2>
            <p className="text-sm text-muted">
              Виж кой е най-активен и следи прогреса си по области.
            </p>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted text-center">
        Версия 1.31.0 · Списъкът е по „100 национални туристически обекта“ · Координатите са от OpenStreetMap
      </p>

      <p className="text-center mt-6">
        <Link href="/" className="text-primary font-medium">
          Към картата →
        </Link>
      </p>
    </main>
  );
}
