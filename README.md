# Открий България

PWA за откриване на известни места в България. Регистрирай се, отбелязвай посещения на картата и в списъка, трупай точки и значки.

**Жив сайт:** https://otkrii-bulgaria-pwa.vercel.app  
**Repo:** https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa

## Статус

- Автентикация (JWT + httpOnly cookie + sessions)
- **Гост режим**: карта, списък и детайли на местата са достъпни без вход; отбелязването на посещения изисква акаунт
- Интерактивна карта с Leaflet (зелен/червен/син маркери + геолокация)
- Списък с търсене, филтри по категория/статус, сортиране по близост и област
- Детайлна страница с описание от Уикипедия, област, практическа информация, сгъваеми раздели (История, Значение, Легенди, Чудеса, Факти, Съвет за посетителя), навигация и авторство на снимката
- „Бях тук“ (+10 точки), с проверка, че си на по-малко от 2 км от мястото
- Профил с прогрес, именувани значки (до 100 места) и споделяне
- Класация (топ 20)
- PWA (manifest, service worker v37, offline страница, икони, install prompt)
- Каноничен каталог с 100 уникални забележителности (без повтарящи се имена и без обикновени градчета)
- Всяко място има текст от българската Уикипедия, проверени координати в България и AI илюстрация по истинския вид на обекта (с етикет „AI илюстрация“)
- Подробен одит на координати, текстове и снимки: `docs/audit.md`
- Seed/setup/migrate са защитени с SEED_SECRET в production
- Sitemap, Open Graph и robots.txt сочат към https://otkrii-bulgaria-pwa.vercel.app
- Възможност за нулиране на посещенията от профила (за тестване)
- Препоръчано следващо място на началната страница (най-близо или случайно)

## Локално стартиране

1. Клонирай репото и копирай `.env.example` в `.env.local`:
   - `DATABASE_URL`: Neon Postgres (**препоръчително pooled** с `pgbouncer=true`)
   - `JWT_SECRET`: дълъг случаен низ (минимум 32 символа; задължителен в production)
   - `NEXT_PUBLIC_APP_URL`: `http://localhost:3000`
   - `SEED_SECRET`: за локален тест на `/api/seed` (в development не е задължителен)
2. Инсталирай, обнови схемата и зареди каталога:
   ```bash
   npm install
   npx prisma db push
   npm run db:seed
   ```
3. Стартирай с `npm run dev`.

Каталогът е в `data/places.json`. AI илюстрациите са в `data/place-images/batch-NN.json` (base64 WebP) и се разпакетират в `public/places/` автоматично преди `dev` и `build` (`scripts/decode-place-images.mjs`). Източникът и скриптът за обновяване от Уикипедия/Commons са `data/places-source.json` и `scripts/fetch_places.py`.

## Деплой на Vercel

1. Свържи това repo в Vercel. Build командата е `npm run build` (тя разпакетира и снимките).
2. Добави Environment Variables:
   - `DATABASE_URL` (Neon **pooled** connection string)
   - `JWT_SECRET` (задължителен)
   - `NEXT_PUBLIC_APP_URL` = `https://otkrii-bulgaria-pwa.vercel.app` (или твоят домейн)
   - `SEED_SECRET` (задължителен в production)
3. След първи деплой или след промяна на схемата извикай последователно (с тайната):
   - `/api/setup?secret=ТВОЯ_SEED_SECRET` (добавя липсващите външни ключове и чисти осиротели записи),
   - `/api/migrate?secret=ТВОЯ_SEED_SECRET` (добавя новите колони), после
   - `/api/seed?secret=ТВОЯ_SEED_SECRET` (зарежда 100-те места и премахва старите записи, които не са в каталога, заедно с техните посещения).
   - Seed-ът е идемпотентен: може да се пуска многократно. Единствената разрушителна стъпка е премахването на места извън каталога и посещенията към тях; отговорът връща `prunedNames` и `removedVisits`.
   - Алтернативно локално: `npx prisma db push && npm run db:seed` с `DATABASE_URL` от Vercel.

Старите адреси `otkrii-bulgaria.vercel.app` и `otkhi-bulgaria-pwa.vercel.app` не се използват.

## Функции

- Регистрация / вход с имейл и парола
- Middleware за защита на routes
- Карта, списък, детайлна страница с навигация към Google Maps
- Профил, значки, споделяне на прогрес, класация
- PWA с offline поддръжка и install prompt
