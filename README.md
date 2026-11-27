# Открий България

PWA мобилно уеб приложение за откриване и отбелязване на известни места в България.

**Статус: Готов за деплой на Vercel.**

## Технологии

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + Neon Postgres
- React Leaflet + OpenStreetMap
- JWT сесии (httpOnly cookies)

## Настройка локално

1. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres connection string (препоръчително pooled connection за serverless)
   - `JWT_SECRET` — дълъг случаен низ
   - `NEXT_PUBLIC_APP_URL` — http://localhost:3000
2. Инсталирай зависимости:
   ```bash
   npm install
   ```
3. Генерирай Prisma client и push-ни схемата:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Seed-ни местата:
   ```bash
   npm run db:seed
   ```
5. Стартирай:
   ```bash
   npm run dev
   ```

## Деплой на Vercel

1. Създай проект в Vercel и свържи с това repo: https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa
2. Добави Environment Variables:
   - `DATABASE_URL` (Neon pooled connection string за по-добра производителност)
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` (твоят Vercel URL, напр. `https://otkrii-bulgaria.vercel.app`)
3. Build командата е настроена в `vercel.json` / `package.json` да изпълнява `prisma generate && next build`.
4. След първи деплой изпълни seed (или ръчно през Neon console / `prisma db seed`).

## Функции (пълнофункционални)

- Регистрация / вход с имейл и парола (JWT в httpOnly cookie)
- Middleware за защита на routes
- Интерактивна карта с маркери (зелен = посетено, червен = още не) + popup към детайл
- Бутон „Моето местоположение“ на картата (син маркер) с геолокация
- Локални marker икони (работи по-добре offline / PWA)
- Списък с места с търсене, филтър (Всички / Посетени / Нови + по категория) и детайлна страница
- Детайлна страница на място с изображение, категория, линк към Google Maps, обратно към списъка и бутон „Бях тук“ (+10 точки)
- Профил с прогрес бар, точки и значки (1, 5, 10, 15, 20, 25, 30, 35 места)
- Списък с последни посещения в профила
- Класация (leaderboard) с топ потребители по точки
- PWA: manifest, икони, service worker за offline-friendly, safe-area за iOS
- Offline страница (`/offline`)
- Готов за деплой на Vercel (prisma generate в build)

Нови места се добавят с ред в таблицата `places` или чрез seed (35+ места с категории вече са в seed.ts).

## Структура

- `app/` — страници и API routes
- `components/` — UI компоненти
- `lib/` — auth, prisma, badges, categories
- `prisma/` — схема и seed
- `public/` — PWA assets (manifest, icons, sw.js, markers/)
- `middleware.ts` — auth redirects

Проектът е готов за деплой на Vercel.

Repo: https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Последни подобрения

- Локални Leaflet marker икони в `/public/markers/` за по-надеждна работа в PWA/offline
- Подобрен Service Worker (v10) с кеширане на маркерите
- Споделен util за етикети на категории (`lib/categories.ts`)
- Offline страница (`/offline`) + по-добър Service Worker
- `robots.txt`
- Пълна функционалност: auth, карта, списък, детайл, профил, значки, класация, PWA

**Готов за деплой на Vercel.** Свържи repo-то, добави `DATABASE_URL`, `JWT_SECRET` и `NEXT_PUBLIC_APP_URL`, след което `prisma db push` + seed.
