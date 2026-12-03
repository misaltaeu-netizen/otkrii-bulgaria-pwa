## 1.11.0 (2026-12-03) — потвърдена готовност за деплой

- Проектът е напълно функционален: автентикация (JWT + sessions), интерактивна карта (Leaflet), списък с филтри, детайлни страници, профил с точки и значки, любими места, класация, региони.
- PWA (manifest, service worker, install prompt, offline) е готов.
- Prisma + Neon Postgres схема е стабилна.
- Готов за деплой на Vercel. Следваща планирана подобрение: marker clustering на картата за по-добра производителност при 100 места.

## 1.10.2 (2026-12-03) — build fix: FavoriteButton + favorited status


- Поправен липсващ import на `FavoriteButton` в детайлната страница (production build error).
- Добавено поле `favorited` в `AppPlace` + зареждане от Prisma `favorites`.
- Поправен unused param в `GET /api/favorite`.
- Премахнати merge conflict маркери в README.
- Production build минава успешно. Готов за Vercel + Neon.

## 1.10.1 (2026-12-03) — финална полировка + интеграция на любими и смяна на парола

- Добавен бутон „Изчисти филтрите“ в списъка с места.
- Service Worker вдигнат на v96.
- Интегрирани новите функции от 1.10.0: любими места (Favorite) и смяна на парола.
- Синхронизирани версии. Проектът е напълно готов за Vercel + Neon.

## 1.10.0 (2026-12-03) — любими места и смяна на парола

- Добавен модел Favorite в Prisma + API `/api/favorite` за маркиране на любими места.
- Нов FavoriteButton в детайлната страница на место (само за влезли потребители).
- Нов API `/api/profile/password` и форма ChangePasswordForm в профила за смяна на парола (с проверка на текущата).
- Проектът остава напълно готов за Vercel + Neon. Следваща стъпка: marker clustering на картата.
