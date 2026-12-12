# AYAH | آية

An Arabic-first Quran companion built as a Telegram bot, with a Telegram
Mini App planned as a later project phase.

## Current phase

Phase 1.6 — Core foundation, bot profile and command configuration.

The current implementation provides:
- `/start`, `/help`, and `/menu`.
- An Arabic inline main menu.
- Callback-based navigation between six initial sections.
- Local tests for menu construction and command parsing.

The section pages are placeholders. Quran text, recitations, tafsir,
adhkar content, prayer data, and other religious materials have not
been bundled or activated in this phase.

## Project layout

- `tgcloud/handlers/` — Telegram update handlers.
- `tgcloud/lib/` — shared serverless modules.
- `tgcloud/schema.js` — database schema, currently unchanged.
- `tests/` — local Node.js unit tests; not deployed.
- `docs/tgcloud-sdk.md` — Telegram Serverless SDK reference.

## Local validation

```sh
npm run check
npm test
npx --yes --package=@tgcloud/cli tgcloud status
```

## Runtime constraints

Serverless modules run in Telegram's V8 runtime. Use only the platform SDK
and project modules from `tgcloud/`; do not rely on Node.js filesystem APIs
or third-party npm packages inside serverless modules.

## Content integrity

Do not invent, paraphrase, or modify Quranic text and present it as scripture.
Any Quran text, translation, tafsir, hadith, or recitation added later must
have a verified source and an appropriate usage basis.

## Release safety

Local tests and `tgcloud run` are not deployments. Review `tgcloud status`
before any push. Database schema changes require a separate reviewed migration.
Do not deploy or migrate without an explicit release decision.

## Bot configuration audit

Run `npm run bot:audit` to inspect the linked bot identity, profile,
and command scopes through read-only Bot API calls.

Run `npm run webhook:status` to inspect webhook state using the TgCloud CLI.

## Telegram bot profile

- `npm run bot:audit` — read the bot profile and command scopes.
- `npm run profile:configure` — safely configure the approved profile
  descriptions and command scopes, then read them back for verification.
- `npm run webhook:status` — inspect the managed webhook with TgCloud CLI.

The bot display name is preserved. Arabic-specific descriptions and
commands are configured for Arabic-speaking private chats. English
descriptions and commands are used as fallback values.
