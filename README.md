# Открий България

PWA мобилно уеб приложение за откриване и отбелязване на известни места в България.

## Технологии

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + Neon Postgres
- React Leaflet + OpenStreetMap
- JWT сесии (httpOnly cookies)

## Настройка локално

1. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres connection string
   - `JWT_SECRET` — дълъг случаен низ
   - `NEXT_PUBLIC_APP_URL` — http://localhost:3000

2. Инсталирай зависимости:
   ```bash
   npm install
   ```

3. Генерирай Prisma клиента и пушни схемата:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Запълни началните места (35+ известни места):
   ```bash
   npm run db:seed
   ```

5. Стартирай:
   ```bash
   npm run dev
   ```

## Деплой на Vercel

1. Създай проект в Vercel и свържи с това repo.
2. Добави Environment Variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` (твоят Vercel URL)
3. Build командата е настроена в `vercel.json` / `package.json` да изпълнява `prisma generate && next build`.
4. След първи деплой изпълни seed (или ръчно през Neon console / prisma db seed).

## Функции (пълнофункционални)

- Регистрация / вход с имейл и парола (JWT в httpOnly cookie)
- Middleware за защита на routes
- Интерактивна карта с маркери (зелен = посетено, червен = още не) + popup към детайл
- Списък с места с търсене и детайлна страница
- Детайлна страница на място с изображение и бутон „Бях тук“ (+10 точки)
- Профил с прогрес бар, точки и значки (1, 5, 10, 15, 20, 25, 30, 35 места)
- Списък с последни посещения в профила
- PWA: manifest, икони, service worker за offline-friendly
- Готов за деплой на Vercel (prisma generate в build)

Нови места се добавят с ред в таблицата `places` или чрез seed (35+ места вече са в seed.ts).

## Структура

- `app/` — страници и API routes
- `components/` — UI компоненти
- `lib/` — auth, prisma, badges
- `prisma/` — схема и seed
- `public/` — PWA assets (manifest, icons, sw.js)
- `middleware.ts` — auth redirects

Проектът е готов за деплой на Vercel.
