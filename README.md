# Открий България

PWA мобилно уеб приложение за откриване и отбелязване на известни места в България.

## Технологии

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + Neon Postgres
- React Leaflet + OpenStreetMap
- JWT сесии

## Настройка

1. Копирай `.env.example` в `.env` и попълни `DATABASE_URL` (Neon) и `JWT_SECRET`.
2. Инсталирай зависимости:
   ```bash
   npm install
   ```
3. Генерирай Prisma клиента и пушни схемата:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Запълни началните места:
   ```bash
   npm run db:seed
   ```
5. Стартирай:
   ```bash
   npm run dev
   ```

## Функции

- Регистрация / вход с имейл и парола
- Интерактивна карта с маркери (зелен = посетено)
- Списък с места и детайли
- Бутон „Бях тук“ (+10 точки)
- Профил с прогрес, точки и значки
- PWA (може да се инсталира на телефон)

Нови места се добавят само с ред в таблицата `places`.
