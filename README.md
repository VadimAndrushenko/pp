# Payload Blank Template

This template comes configured with the bare minimum to get started on anything you need.

## Локализация

Языки сайта задаются в одном месте — `src/i18n/config.ts` (`LOCALES`). Русский язык отдаётся без префикса, остальные — с префиксом (`/en`, `/vi` и т.д.). Из этого конфига выводятся роутинг, `hreflang`, sitemap, manifest, язык Payload и переключатель языков.

Чтобы добавить язык (например, вьетнамский):

1. Добавьте код в `LOCALES` и заполните `LOCALE_LABELS`, `INTL_LOCALE`, `OG_LOCALE`.
2. Добавьте словарь интерфейса `src/i18n/dictionaries/<код>.ts` и тексты страниц `src/i18n/content/<код>.ts`, зарегистрируйте их в `get-dictionary.ts` и `get-content.ts`.
3. Создайте миграцию Payload: язык добавляется в enum `enum__locales` и в таблицы `*_locales`.
4. Если нужен другой алфавит, добавьте сабсет шрифта в `src/app/[lang]/(site)/layout.tsx`.

Тексты меню, событий, галереи, настроек и alt-тексты изображений хранятся в Payload и переводятся в админке. Для медиа alt-текст задаётся отдельно для каждого языка. Если перевод для поля не заполнен, Payload отдаёт значение языка по умолчанию (`ru`).

Контентные страницы генерируются статически для всех языков из `LOCALES`: `src/app/[lang]/(site)/layout.tsx` задаёт параметры языков, а страницы категорий меню и событий — slug’и из БД. Реестр страниц для sitemap и ревалидации — `src/lib/routing/site-routes.ts`; при добавлении новой страницы добавьте её туда. Тяжёлые чтения Payload кэшируются с тегами, а хуки админки сбрасывают кэш данных и ISR для всех языков. `/manifest.webmanifest` статический и генерируется на языке по умолчанию. Исключение — `/today`: это динамический редирект на актуальное событие.

При переносе существующей базы на схему с локалями:

1. Примените миграции: `pnpm migrate`.
2. Заполните английские переводы контента: `pnpm seed:menu-en && pnpm seed:content-en && pnpm seed:media-en`. Скрипты идемпотентны, обновляют только локаль `en` и сообщают о строках, для которых не нашлось перевода.

Миграции и сиды находятся в каталоге `db/` (`db/migrations`, `db/seed`). Каталог добавлен в `.gitignore` и не коммитится — это локальный инструментарий работы с БД. Путь к миграциям настроен в `src/payload.config.ts` (`migrationDir`), команды из `package.json` используют файлы из `db/seed`.

## Quick start

This template can be deployed directly from our Cloud hosting and it will setup MongoDB and cloud S3 object storage for media.

## Quick Start - local setup

To spin up this template locally, follow these steps:

### Clone

After you click the `Deploy` button above, you'll want to have standalone copy of this repo on your machine. If you've already cloned this repo, skip to [Development](#development).

### Development

1. First [clone the repo](#clone) if you have not done so already
2. `cd my-project && cp .env.example .env` to copy the example environment variables. You'll need to add the `MONGODB_URL` from your Cloud project to your `.env` if you want to use S3 storage and the MongoDB database that was created for you.

3. `pnpm install && pnpm dev` to install dependencies and start the dev server
4. open `http://localhost:3000` to open the app in your browser

That's it! Changes made in `./src` will be reflected in your app. Follow the on-screen instructions to login and create your first admin user. Then check out [Production](#production) once you're ready to build and serve your app, and [Deployment](#deployment) when you're ready to go live.

#### Docker (Optional)

If you prefer to use Docker for local development instead of a local MongoDB instance, the provided docker-compose.yml file can be used.

To do so, follow these steps:

- Modify the `MONGODB_URL` in your `.env` file to `mongodb://127.0.0.1/<dbname>`
- Modify the `docker-compose.yml` file's `MONGODB_URL` to match the above `<dbname>`
- Run `docker-compose up` to start the database, optionally pass `-d` to run in the background.

## How it works

The Payload config is tailored specifically to the needs of most websites. It is pre-configured in the following ways:

### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- #### Users (Authentication)

  Users are auth-enabled collections that have access to the admin panel.

  For additional help, see the official [Auth Example](https://github.com/payloadcms/payload/tree/3.x/examples/auth) or the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.

- #### Media

  This is the uploads enabled collection. It features pre-configured sizes, focal point and manual resizing to help you manage your pictures.

### Docker

Alternatively, you can use [Docker](https://www.docker.com) to spin up this template locally. To do so, follow these steps:

1. Follow [steps 1 and 2 from above](#development), the docker-compose file will automatically use the `.env` file in your project root
1. Next run `docker-compose up`
1. Follow [steps 4 and 5 from above](#development) to login and create your first admin user

That's it! The Docker instance will help you get up and running quickly while also standardizing the development environment across your teams.

## Questions

If you have any issues or questions, reach out to us on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).
