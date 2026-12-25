# Референсный проект книги «Fullstack с нуля»

Сквозной таск-менеджер по шагам. Каждый проектный шаг книги сохранён тегами:

- `pNN-NN-start` — состояние до шага;
- `pNN-NN-end` — состояние после шага.

## Как пользоваться

- Пропустил предыдущие части — скачай ZIP стартового тега и продолжай с него.
- Сделал шаг сам — сравни с итоговым тегом.
- Теги добавляются по мере роста проекта.

Пример для главы 4.1:

```text
https://github.com/dadaVoloda/fullstack-book-project/archive/refs/tags/p04-01-start.zip
https://github.com/dadaVoloda/fullstack-book-project/archive/refs/tags/p04-01-end.zip
```

## Структура

```text
apps/
  web/        # фронтенд на Vite + React + TypeScript
  api/        # сервер на Node.js
```

## Запуск

```bash
cd apps/web
pnpm install
pnpm dev
```

Сборка:

```bash
cd apps/web
pnpm build
```

Секретов в репозитории нет; локальные `.env` не коммитятся.
