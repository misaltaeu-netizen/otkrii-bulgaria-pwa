import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Award, Smartphone, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'За приложението',
  description: 'Какво е Открий България и как работи.',
};

export default function AboutPage() {
  return (
    <main className="p-4 max-w-lg mx-auto pb-8">
      <h1 className="text-2xl font-bold mb-4 text-center">За Открий България</h1>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-4 space-y-4">
        <p className="text-gray-700 leading-relaxed">
          <strong>Открий България</strong> е безплатно прогресивно уеб приложение (PWA) за откриване на 100 известни места в България. 
          Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и събирай значки.
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm">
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
            <span>Инсталируемо PWA (Android и iPhone)</span>
          </div>
          <div className="flex items-start gap-2">
            <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Класация · <a href="/regions" className="underline">Региони</a> и споделяне на прогрес</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-4">
        <h2 className="font-semibold mb-2">Как работи</h2>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1.5">
          <li>Разгледай картата или списъка без регистрация (гост режим).</li>
          <li>Регистрирай се, за да отбелязваш посещения.</li>
          <li>Натисни „Бях тук“ на по-малко от 2 км от мястото – получаваш 10 точки.</li>
          <li>Събирай значки според броя посетени места.</li>
          <li>Инсталирай приложението за по-бърз достъп и offline страница.</li>
        </ul>
      </div>

      <div className="bg-green-50 rounded-xl p-5 border border-green-100 text-center">
        <p className="text-sm text-green-900 mb-3">
          Готов ли си да откриеш България?
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium"
          >
            Към картата
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-white border border-primary text-primary rounded-lg text-sm font-medium"
          >
            Регистрация
          </Link>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center mt-6">
        Версия 1.1.13 · Данните са от българската Уикипедия · Илюстрациите са AI-генерирани
      </p>
    </main>
  );
}
