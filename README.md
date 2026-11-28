# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Repo:** https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Статус

✅ **Готов за деплой на Vercel.**  
✅ Автентикация (JWT + httpOnly cookie + sessions)  
✅ Интерактивна карта с Leaflet (зелен/червен/син маркери + геолокация)  
✅ Списък с търсене, филтри по категория/статус и сортиране по близост  
✅ Детайлна страница + „Бях тук“ (+10 точки)  
✅ Профил с прогрес бар, точки, именувани значки и последни посещения  
✅ Споделяне на прогрес (Web Share / clipboard)  
✅ Класация с маскирани имейли / displayName  
✅ PWA (manifest, service worker v30, offline страница, икони, install prompt)  
✅ Neon Postgres + Prisma (100+ места в локалния seed; повече чрез API endpoints, включително 100 Национални туристически обекта)  
✅ Sitemap и health check  
✅ Seed/setup ендпойнти защитени с SEED_SECRET в production  
✅ Бързи връзки от началната страница  
✅ Персонализирано поздравление  
✅ Security headers + Open Graph  

**Последна актуализация:** SW v30, Node engines, финална production polish.
**Статус на деплой:** Проектът е напълно готов за production деплой на Vercel. Build-ът минава успешно, всички основни функции (автентикация, карта, списък, детайл, профил, точки/значки, PWA) са имплементирани.

## Локално стартиране

1. Клонирай:
   ```bash
   git clone https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa.git
   cd otkrii-bulgaria-pwa
   ```
2. Инсталирай зависимости:
   ```bash
   npm install
   ```
3. Копирай `.env.example` в `.env` и попълни:
   - `DATABASE_URL` — Neon Postgres connection string
   - `JWT_SECRET` — дълъг случаен низ (мин. 32 символа)
   - `NEXT_PUBLIC_APP_URL` — `http://localhost:3000`
   - `SEED_SECRET` — опционално за защита на seed ендпойнтите
4. Създай таблиците и сейдни данните:
   ```bash
   npx prisma db push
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
   - `SEED_SECRET` (опционално, но **препоръчително** — защитава `/api/seed*`)
3. Build командата е настроена в `vercel.json` / `package.json` да изпълнява `prisma generate && next build`.
4. След първи деплой изпълни seed:
   - Локално с `DATABASE_URL` от Vercel: `npx prisma db push && npm run db:seed`
   - Или извикай `/api/seed?secret=ТВОЯ_SEED_SECRET` (и другите seed ендпойнти ако искаш повече места)

## Функции

- Регистрация / вход с email и парола
- Middleware за защита на routes
- Интерактивна карта с маркери + „Моето местоположение“
- Списък с търсене, филтри по категория и статус
- Детайлна страница с изображение, Google Maps линк и бутон „Бях тук“
- Профил с прогрес бар, точки, значки и последни посещения
- Споделяне на прогрес
- Класация с маскирани имейли / displayName
- PWA с offline поддръжка и install prompt

Проектът е пълнофункционален и готов за production деплой на Vercel.
