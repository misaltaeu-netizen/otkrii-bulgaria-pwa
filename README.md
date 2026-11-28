# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Repo:** https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Статус

✅ Готов за деплой на Vercel.  
✅ Автентикация (JWT + httpOnly cookie + sessions)  
✅ Интерактивна карта с Leaflet (зелен/червен/син маркери + геолокация)  
✅ Списък с търсене, филтри по категория/статус и сортиране по близост  
✅ Детайлна страница + „Бях тук“ (+10 точки)  
✅ Профил с прогрес бар, точки, именувани значки и последни посещения  
✅ Споделяне на прогрес (Web Share / clipboard)  
✅ Класация (топ 20)  
✅ PWA (manifest, service worker v19, offline страница, икони, install prompt)  
✅ Neon Postgres + Prisma (60+ уникални места в seed)  
✅ Sitemap и health check  

**Последна актуализация:** добавено displayName (име в профил и класация), подобрен PWA SW v20, по-безопасен Vercel build.

## Локално стартиране

1. Клонирай:
   ```bash
   git clone https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa.git
   cd otkrii-bulgaria-pwa
   ```
2. Копирай `.env.example` в `.env.local` и попълни:
   - `DATABASE_URL` — Neon Postgres (**препоръчително pooled** connection string с `pgbouncer=true`)
   - `JWT_SECRET` — дълъг случаен низ (минимум 32 символа)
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
4. След първи деплой изпълни seed:
   - Локално с `DATABASE_URL` от Vercel: `npx prisma db push && npm run db:seed`
   - Или през Neon SQL editor / Prisma Studio.

## Функции

- Регистрация / вход с имейл и парола (с потвърждение)
- Middleware за защита на routes (с публичен `/offline`)
- Интерактивна карта с маркери + „Моето местоположение“
- Списък с търсене, филтри по категория и статус
- Детайлна страница с изображение, Google Maps линк и бутон „Бях тук“
- Профил с прогрес бар, точки, значки и последни посещения
- Споделяне на прогрес
- Класация с маскирани имейли
- PWA с install prompt, offline страница и service worker
- Sitemap (`/sitemap.xml`) и health check (`/api/health`)

Нови места се добавят чрез seed или директно в таблицата `places`.

**Готов за деплой на Vercel.** Свържи repo-to (https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa), добави `DATABASE_URL` (Neon pooled), `JWT_SECRET` и `NEXT_PUBLIC_APP_URL`, след което `prisma db push` + seed. Проектът е пълнофункционален PWA.
