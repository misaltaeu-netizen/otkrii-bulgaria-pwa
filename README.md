# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъа, трупай точки и значки.

**Repo:** https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Статус

✅ Готов за деплой на Vercel.  
✅ Автентикация (JWT + httpOnly cookie)  
✅ Интерактивна карта с Leaflet (зелен/червен/син маркери)  
✅ Списъ с търсене и филтри  
✅ Детайлна страница + „Бях тук“ (+10 точки)  
✅ Профил с прогрес, точки, значки и последни посещения  
✅ Споделяне на прогрес (Web Share / clipboard)
✅ Класация  
✅ PWA (manifest, service worker v14, offline страница, икони, **install prompt**)  
✅ Neon Postgres + Prisma (43 уникални места в seed)  
✅ Sitemap и health check

## Локално стартиране

1. Клонирай:
   ```bash
   git clone https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa.git
   cd otkrii-bulgaria-pwa
   ```
2. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres (**препоръчително pooled** connection string)
   - `JWT_SECRET` — дълъг случаен низ
   - `NEXT_PUBLIC_APP_URL` — `http://localhost:3000`
3. Инсталирай и seed:
   ```bash
   npm install
   npx prisma db push
   npm run db:seed
   ```
4. Стартирай:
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

## Функции

- Регистрация / вход с имейл и парола
- Middleware за защита на routes (с публичен `/offline`)
- Интерактивна карта с маркери + „Моето местоположение“
- Списъ с търсене, филтри по категория и статус
- Детайлна страница с изображение, Google Maps линк и бутон „Бях тук“
- Профил с прогрес бар, точки, значки и последни посещения
✅ Споделяне на прогрес (Web Share / clipboard)
- Класация с маскирани имейли
- PWA с install prompt, offline страница и service worker
- Sitemap (`/sitemap.xml`) и health check (`/api/health`)

Нови места се добавят чрез seed или директно в таблицата `places`.

**Готов за деплой на Vercel.** Свържи repo-to, добави `DATABASE_URL`, `JWT_SECRET` и `NEXT_PUBLIC_APP_URL`, след което `prisma db push` + seed.

## Последна актуализация

Добавено споделяне на прогрес от профила. Service Worker v14. Проектът е напълно готов за деплой.
