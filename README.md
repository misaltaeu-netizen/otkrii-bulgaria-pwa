# Открий България

PWA мобилно уеб приложение за откриване и отбелязване на известни места в България.

**Статус: Готов за деплой на Vercel.**

Repo: https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Технологии

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + Neon Postgres
- React Leaflet + OpenStreetMap
- JWT сесии (httpOnly cookies)

## Настройка локално

1. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres connection string (**препоръчително pooled** за serverless)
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
   - `DATABASE_URL` (Neon **pooled** connection string)
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` (твоят Vercel URL, напр. `https://otkrii-bulgaria.vercel.app`)
3. Build командата е настроена в `vercel.json` / `package.json` да изпълнява `prisma generate && next build`.
4. След първи деплой изпълни seed (или ръчно през Neon console / `prisma db seed`).

## Функции (пълнофункционални)

- Регистрация / вход с имейл и парола (JWT в httpOnly cookie)
- Middleware за защита на routes (с публичен `/offline`)
- Интерактивна карта с маркери (зелен = посетено, червен = още не) + popup към детайл
- Бутон „Моето местоположение“ на картата (син маркер) с геолокация
- Локални marker икони (работи по-добре offline / PWA)
- Списък с места с търсене, филтър (Всички / Посетени / Нови + по категория) и детайлна страница
- Детайлна страница на място с изображение, категория, линк към Google Maps, обратно към списъка и бутон „Бях тук“ (+10 точки)
- Профил с прогрес бар, точки и значки (1, 5, 10, 15, 20, 25, 30, 35 места)
- Списък с последни посещения в профила
- Класация (leaderboard) с топ потребители по точки
- PWA: manifest, икони, service worker (v11) за offline-friendly, safe-area за iOS, **install prompt**
- Offline страница (`/offline`)
- Sitemap (`/sitemap.xml`)
- Готов за деплой на Vercel (prisma generate в build)

Нови места се добавят с ред в таблицата `places` или чрез seed (40 места с категории вече са в seed.ts).

## Структура

- `app/` — страници и API routes
- `components/` — UI компоненти
- `lib/` — auth, prisma, badges, categories
- `prisma/` — схема и seed
- `public/` — PWA assets (manifest, icons, sw.js, markers/)
- `middleware.ts` — auth redirects

Проектът е готов за деплой на Vercel.

## Последни подобрения

- Install prompt за PWA (показва се автоматично когато е възможно)
- Service Worker v11 с по-добра offline поддръжка
- Sitemap и публичен `/offline`
- Подобрен `.env.example` с Neon pooled tip
- Middleware позволява `/offline` без логин

**Готов за деплой на Vercel.** Свържи repo-то, добави `DATABASE_URL`, `JWT_SECRET` и `NEXT_PUBLIC_APP_URL`, след което `prisma db push` + seed.
