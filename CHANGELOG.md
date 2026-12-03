## 1.11.0 (2026-12-03) — marker clustering на картата

- Добавено **marker clustering** с `react-leaflet-cluster` + `leaflet.markercluster`.
- При zoom-out маркерите се групират в neon-зелени кръгове с брояч; при zoom ≥ 14 се разпадат.
- Персонализирани cluster икони в стила на приложението (светла/тъмна тема).
- `disableClusteringAtZoom={14}`, `maxClusterRadius={50}`, spiderfy при max zoom.
- Версията на service worker остава v97 (без промяна в кеша).
- Проектът остава готов за Vercel + Neon.


## 1.10.2 (2026-12-03) — build fix: FavoriteButton + favorited status

- Поправен липсващ import на `FavoriteButton` в детайлната страница (production build error).
- Добавено поле `favorited` в `AppPlace` + зареждане от Prisma `favorites`.
- Поправен unused param в `GET /api/favorite`.
- Премахнати merge conflict маркери в README.
- Production build минава успешно. Готов за Vercel + Neon.

## 1.10.1 (2026-12-03) — финална полировка + интеграция на любими и смяна на парола

- Добавен бутон „Изчисти филтрите“ в списъа с места.
- Service Worker вдигнат на v96.
- Интегрирани новите функции от 1.10.0: любими места (Favorite) и смяна на парола.
- Синхронизирани версии. Проектът е напълно готов за Vercel + Neon.
