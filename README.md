# AYAH | آية

An Arabic-first Quran companion built as a Telegram bot, with a Telegram
Mini App planned as a later project phase.

## Current phase

Phase 1.1 — Core Foundation.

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
