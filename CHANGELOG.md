## 1.23.1 (2026-12-04) — пълен package-lock + verified build

- Генериран пълен `package-lock.json` (~7200 реда) за детерминирани Vercel инстали
- Локален `npm run build` минава успешно (Next.js 15.5, всички routes)
- Версии синхронизирани до 1.23.1

## 1.23.0 (2026-12-04) — стабилни nto-ID и по-добър offline

- Публичните ID на местата са винаги `nto-{печат}` (книжка/карта/списък без смесени cuid)
- `resolvePlace` споделен за visit + favorite API (поддържа nto-* и cuid)
- Профилът линква любими и последни печати през стабилни ID
- Service worker v109: precache на /places, /about, /regions; API не се кешира
- Готов за Vercel деплой

## 1.22.0 (2026-12-04) — PWA shortcuts и polish

- Добавени PWA shortcuts в manifest.json (Карта, Списък, Профил, Региони)
- Service worker cache → v108
- package.json версия 1.22.0

## По-стари версии

Виж git log за подробности.
