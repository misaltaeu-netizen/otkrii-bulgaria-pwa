# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Жив сайт:** [https://otkrii-bulgaria-pwa.vercel.app](https://otkrii-bulgaria-pwa.vercel.app)
**Repo:** [https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa](https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa)

## Статус (v1.10.1)

- Автентикация (JWT + httpOnly cookie + sessions)
- **Гост режим**: карта, списък, детайли и региони са достъпни без вход; отбелязването на посещения и личният прогрес изискват акаунт
- Интерактивна карта с Leaflet (зелен/червен/син маркери + геолокация)
- Списък с търсене, филтри по категория/статус/регион, сортиране по близост и област
- Детайлна страница с описание от Уикипедия, област, практическа информация, сгъваеми раздели
- „Бях тук“ (+10 точки), с проверка, че си на по-малко от 2 км от мястото
- Профил с прогрес, именувани значки (до 100 места) и споделяне
- Класация (топ 20)
- Страница „Региони“ с прогрес по региони
- Страница „За приложението“ (/about)
- PWA (manifest, service worker v96, offline, install prompt, комитнати icons)
- Каноничен каталог с 100 уникални забележителности
- **Тъмна/светла тема** с бутон и запомняне на предпочитанието
<<<<<<< HEAD
- **Готов за деплой на Vercel (v1.9.4)** – виж `docs/DEPLOY.md`
=======
- **Готов за деплой на Vercel (v1.10.0)** – виж `docs/DEPLOY.md`
>>>>>>> 93623ead9050a26d88222f877c5d14ff393ae537

## Локално стартиране

1. Клонирай репото и копирай `.env.example` в `.env.local`:
   - `DATABASE_URL`: Neon Postgres (pooled с `pgbouncer=true`)
   - `JWT_SECRET`: минимум 32 символа
   - `NEXT_PUBLIC_APP_URL`: `http://localhost:3000`
   - `SEED_SECRET`: за `/api/seed` в production
2. `npm install && npx prisma db push && npm run db:seed && npm run dev`

## Деплой

Виж `docs/DEPLOY.md`. Vercel + Neon Postgres.

Repo: https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa
