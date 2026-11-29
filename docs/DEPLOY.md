# Деплой checklist – Открий България

## Предварително

- [ ] Neon Postgres проект създаден (pooled connection string)
- [ ] `DATABASE_URL` с `?sslmode=require&pgbouncer=true` (или еквивалент)
- [ ] `JWT_SECRET` – минимум 32 символа, случаен
- [ ] `SEED_SECRET` – за защита на `/api/seed`, `/api/setup`, `/api/migrate`
- [ ] `NEXT_PUBLIC_APP_URL` = каноничният URL (напр. `https://otkrii-bulgaria-pwa.vercel.app`)

## Vercel

1. Import на https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa
2. Framework: Next.js
3. Build Command: `npm run build` (вече включва prisma generate + декодиране на икони и снимки)
4. Environment Variables (Production + Preview):
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL`
   - `SEED_SECRET`
5. Deploy

## След деплой

1. `/api/setup?secret=SEED_SECRET` – проверка и подготовка на схемата
2. `/api/migrate?secret=SEED_SECRET` – ако има нови колони
3. `/api/seed?secret=SEED_SECRET` – зареждане на 100-те места (идемпотентно)

## Проверка

- [ ] `/login` и `/register` работят
- [ ] След вход: карта, списък, профил, класация
- [ ] PWA: manifest, service worker, install prompt
- [ ] `/api/health` връща OK
- [ ] Геолокация и „Бях тук“ (с проверка на разстояние)

Проектът е готов за production деплой.
