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

4. Запълни началните места (30+ известни места):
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

## Функции

- Регистрация / вход с имейл и парола
- Интерактивна карта с маркери (зелен = посетено, червен = още не)
- Списък с места с търсене и детайлна страница
- Бутон „Бях тук“ (+10 точки)
- Профил с прогрес, точки и значки
- PWA (може да се инсталира на телефон)
- Offline-friendly service worker

Нови места се добавят с ред в таблицата `places` или чрез seed.

## Структура

- `app/` — страници и API routes
- `components/` — UI компоненти
- `lib/` — auth, prisma, badges
- `prisma/` — схема и seed
- `public/` — PWA assets (manifest, icons, sw.js)

Проектът е готов за деплой на Vercel.
