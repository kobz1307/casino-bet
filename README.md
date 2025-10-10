# CryptoBet Arena (Beta)

Монорепозиторий платформы интерактивных пари «CryptoBet Arena». Репозиторий разбит на сервисы:

- `app/web` — фронтенд на Next.js 14 (App Router) с визуализацией лобби и дисциплин.
- `app/api` — Fastify API шлюз (REST + WebSocket).
- `app/orchestrator` — сервис управления раундами и commit-reveal циклом.
- `app/rng-operator` — mock RNG оператор, генерирующий commit/reveal.
- `app/payments-mock` — заглушка ЕЦУПИС для пополнений/выплат.
- `app/infra` — инфраструктурные конфигурации, docker-compose.
- `app/scripts` — вспомогательные скрипты, миграции и сиды.

## Быстрый старт

### 1. Установка зависимостей

1. Установите [pnpm](https://pnpm.io/) глобально.
2. В корне монорепозитория выполните установку зависимостей для всех пакетов: `pnpm install`.

### 2. Конфигурация переменных окружения

В каждом сервисе лежит файл `.env.example`. Скопируйте его в `.env` (или задайте переменные окружения вручную), например:

```bash
cp app/api/.env.example app/api/.env
cp app/web/.env.example app/web/.env
# ...повторите для orchestrator, rng-operator и payments-mock
```

В примерах заданы значения по умолчанию для локального docker-compose окружения. При необходимости скорректируйте URL/секреты.

### 3. Локальный запуск через docker-compose

В каталоге `app/infra` находится базовая конфигурация docker-compose, поднимающая PostgreSQL и все сервисы репозитория:

```bash
cd app/infra
docker compose up --build
```

После успешного старта:

- фронтенд доступен на `http://localhost:3000`;
- API-шлюз — на `http://localhost:3001`;
- mock RNG и платежный сервисы поднимаются внутри сети docker-compose.

Остановить окружение можно командой `docker compose down` (добавьте `-v`, чтобы очистить volume с БД).

### 4. Альтернативный запуск без Docker

Если Docker недоступен, каждую службу можно запустить по отдельности:

```bash
# в отдельных терминалах
pnpm --filter @cryptobet/api dev
pnpm --filter @cryptobet/web dev -- --hostname 0.0.0.0 --port 3000
pnpm --filter @cryptobet/orchestrator dev
pnpm --filter @cryptobet/rng-operator dev
pnpm --filter @cryptobet/payments-mock dev
```

При таком запуске убедитесь, что локальный PostgreSQL доступен по адресу, указанному в переменных окружения `DATABASE_URL`.

Подробности по каждой подсистеме находятся в соответствующих README и документации в поддиректориях.
