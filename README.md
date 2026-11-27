# Открий България

PWA мобилно уеб приложение за откриване и отбелязване на известни места в България.

**Живо демо (след деплой):** [Vercel link ще бъде тук след първия deploy]

## Технологии

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Prisma + Neon Postgres
- React Leaflet + OpenStreetMap
- JWT сесии (httpOnly cookies)
- PWA (manifest + service worker)

## Функции

- Регистрация / вход с имейл и парола
- Интерактивна карта с маркери (зелен = посетено, червен = ново)
- Списък на всички места
- Детайл на място + бутон „Бях тук“ (+10 точки)
- Профил с прогрес, точки и значки
- Работи offline (базово)

## Настройка локално

1. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres connection string
   - `JWT_SECRET` — дълъг случаен низ
2. ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run db:seed
   npm run dev
   ```

## Деплой на Vercel

1. Създай проект в Vercel и свържи с това repo.
2. Добави Environment Variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
3. Build command вече е зададен в `vercel.json` (`prisma generate && next build`).
4. След деплой пусни seed веднъж (чрез Vercel CLI или временно API).

## Repo

https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa
