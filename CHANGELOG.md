## 1.26.0 (2026-12-05) — SEO, метаданни и sitemap

- Динамични `generateMetadata` за всяка страница на място (title, description, Open Graph, canonical)
- Sitemap вече включва всичките 100 детайлни страници (`/places/nto-*`)
- Service worker cache → v115
- Версии синхронизирани до 1.26.0
- По-добра видимост в търсачки и при споделяне на места

## 1.25.0 (2026-12-05) — финална готовност за деплой

- Проектът е напълно функционален и готов за production деплой на Vercel + Neon
- Всички основни модули проверени: автентикация (JWT + sessions), интерактивна карта с clustering, списък с филтри, детайлни страници, профил с точки/значки/любими, PWA (manifest + SW + offline + install prompt)
- Service worker cache → v114
- Версии синхронизирани до 1.25.0
- CI build verified, lockfile стабилен
