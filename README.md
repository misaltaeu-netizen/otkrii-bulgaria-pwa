# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Repo:** https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Статус

✅ Готов за деплой на Vercel.  
✅ Автентикация (JWT + httpOnly cookie)  
✅ Интерактивна карта с Leaflet (зелен/червен/син маркери)  
✅ Списък с търсене и филтри  
✅ Детайлна страница + „Бях тук“ (+10 точки)  
✅ Профил с прогрес, точки, значки и последни посещения  
✅ Класация  
✅ PWA (manifest, service worker, offline страница, икони)  
✅ Neon Postgres + Prisma (40+ места в seed)

## Локално стартиране

1. Клонирай:
   ```bash
   git clone https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa.git
   cd otkrii-bulgaria-pwa
   ```
2. Копирай `.env.example` в `.env` и попълни:
   - `DATABASE_URL` — Neon connection string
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
   - `DATABASE_URL` (Neon pooled connection string за по-добра производителност)
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` (твоят Vercel URL, напр. `https://otkrii-bulgaria.vercel.app`)
3. Build командата е настроена в `vercel.json` / `package.json` да изпълнява `prisma generate && next build`.
4. След първи деплой изпълни seed (или ръчно през Neon console / `prisma db seed`).

## Функции

- Регистрация / вход с имейл и парола
- Middleware за защита на routes
- Карта с маркери + „Моето местоположение“
- Списък с търсене, филтър по статус и категория
- Детайл с изображение, категория, Google Maps линк
- Профил с прогрес бар, точки и значки (1, 5, 10, 15, 20, 25, 30, 35 места)
- Класация по точки
- PWA с offline поддръжка

Нови места се добавят с ред в `prisma/seed.ts` или директно в таблицата `places`.

**Готов за деплой.** Свържи repo-то в Vercel, добави env vars, push и seed.
