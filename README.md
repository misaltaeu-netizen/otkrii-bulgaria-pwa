# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Жив сайт:** [https://otkrii-bulgaria-pwa.vercel.app](https://otkrii-bulgaria-pwa.vercel.app)
**Repo:** [https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa](https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa)

## Статус (v1.28.0)

- Автентикация (JWT + httpOnly cookie + sessions)
- **Гост режим**: карта, списък, детайли и региони са достъпни без вход; отбелязването на посещения и личният прогрес изискват акаунт
- Интерактивна карта с Leaflet (зелен/сиви/син маркери + геолокация + **marker clustering**)
- Списък с търсене, филтри по категория/статус/регион/**любими**, сортиране по близост и област
- Детайлна страница с описание от Уикипедия, област, практическа информация, сгъваеми раздели
- „Бях тук“ (+10 точки), с проверка, че си на по-малко от 2 км от местото
- Профил с прогрес, именувани значки (до 100 места), **любими места**, споделяне и **експорт на прогреса** (.txt)
- **Най-близки непосетени** места според геолокацията (начална страница)
- **Случаен непосетен** обект с един клик (начална страница)
- Класация (топ 20, публична за гости)
- Страница „Региони“ с прогрес по региони
- Страница „За приложението“ (/about)
- PWA (manifest, service worker v116, offline, install prompt, icons, shortcuts)
- Каноничен каталог с 100 уникални забележителности
- **Стабилни nto-* ID** за всички линкове към места
- **Тъмна/светла тема** с бутон и запомняне на предпочитанието
- **Готов за деплой на Vercel (v1.28.0)** – всички функции проверени
- Пълен `package-lock.json` за детерминирани инстали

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
