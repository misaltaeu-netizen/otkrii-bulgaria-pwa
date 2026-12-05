## 1.26.0 (2026-12-05) — потвърдена production готовност и SW bump

- Потвърдено: всички модули (автентикация, карта с clustering, списък с филтри, детайл, профил с точки/значки/любими/експорт, PWA) са пълнофункционални
- Service worker cache → v115
- Версии синхронизирани до 1.26.0
- Готов за деплой на Vercel + Neon Postgres

## 1.25.0 (2026-12-05) — финална готовност за деплой

- Проектът е напълно функционален и готов за production деплой на Vercel + Neon
- Всички основни модули проверени: автентикация (JWT + sessions), интерактивна карта с clustering, списък с филтри, детайлни страници, профил с точки/значки/любими, PWA (manifest + SW + offline + install prompt)
- Service worker cache → v114
- Версии синхронизирани до 1.25.0
- CI build verified, lockfile стабилен

## 1.24.3 (2026-12-05) — lockfile fix + SW v113

- Поправен `package-lock.json` (синхронизиран с package.json след npm install) – `npm ci` вече работи надеждно
- Service worker cache → v113
- Поправка на правописна грешка в README („списъка“)
- Версии синхронизирани до 1.24.3
- Build verified успешно

## 1.24.2 (2026-12-05) — reliable lockfile + SW bump

- Регенериран пълен `package-lock.json` (12751 реда) за надеждни `npm ci` и Vercel builds
- Service worker cache → v112
- Версии синхронизирани

## 1.24.1 (2026-12-05) — privacy + CI

- Поправена страница „Поверителност“: отразява тъмна/светла тема и localStorage; стилове съвместими с dark mode
- CI workflow вече се пуска при push/PR към main (не само workflow_dispatch)
- Service worker cache → v111
- Версии синхронизирани до 1.24.1

## 1.24.0 (2026-12-05) — финален polish за деплой

- Синхронизирани версии до 1.24.0 във всички файлове
- Service worker cache → v110 (по-добър offline precache)
- Подобрена документация и потвърдена готовност за Vercel
- Всички основни функции (автентикация, карта, списък, детайл, профил, точки/значки, PWA) са пълнофункционални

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
