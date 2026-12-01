import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Поверителност',
  description: 'Политика за поверителност на Открий България',
};

export default function PrivacyPage() {
  return (
    <main className="p-4 max-w-3xl mx-auto pb-24">
      <h1 className="text-2xl font-bold mb-4 text-[#111827]">Поверителност</h1>

      <div className="glass rounded-2xl p-5 space-y-4 text-base text-[#374151] leading-relaxed">
        <p>
          <strong className="text-gray-900 dark:text-slate-100">Открий България</strong> е
          безплатно прогресивно уеб приложение за откриване на забележителности.
        </p>

        <section>
          <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Какви данни събираме</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Имейл и парола (хеширана) при регистрация</li>
            <li>По желание — показвано име</li>
            <li>Записи за посетени места (само за влезли потребители)</li>
            <li>
              Местоположение — само в момента на натискане на „Бях тук“, за проверка на разстоянието
              (до 2 км). Координатите не се съхраняват постоянно.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Как използваме данните</h2>
          <p>
            Само за работа на приложението: вход, прогрес, точки, значки и класация. Не продаваме
            лични данни и не използваме рекламни тракери.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Бисквитки и сесии</h2>
          <p>
            Използваме httpOnly cookie за сесия след вход. Тема (светла/тъмна) се пази локално в
            браузъра (localStorage).
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">PWA и офлайн</h2>
          <p>
            Service Worker кешира статични ресурси за офлайн достъп. Личните страници не се
            кешират предварително.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Изтриване</h2>
          <p>
            Можеш да нулираш посещенията от профила. За пълно изтриване на акаунт се свържи с
            поддръжката чрез репото на GitHub.
          </p>
        </section>

        <p className="text-xs text-gray-500 dark:text-slate-500">
          Последна актуализация: 30 ноември 2026.
        </p>
      </div>

      <p className="text-center mt-8">
        <Link href="/about" className="text-sm text-primary font-medium hover:underline">
          ← За приложението
        </Link>
      </p>
    </main>
  );
}
