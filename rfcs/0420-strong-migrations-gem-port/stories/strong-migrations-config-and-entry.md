---
title: "Settings, check registry and environment lookup"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps: ["strong-migrations-package-setup"]
deps-rfc: []
est-loc: 330
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:56Z"
assignee: "strong-migrations-config-and-entry"
blocked-by: null
---

## Context

RFC § Design 2 and 8. Upstream: `lib/strong_migrations.rb` (104 lines). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`developer_env?` and `env` (`strong_migrations.rb`) read `Rails.env`, then `RACK_ENV`,
then `"production"`. trails' app object is `TopLevel.Trails`, read the same way at
`packages/activerecord/lib/connection-handling.ts:385`.

The `prepend` block at `:97-104` is wired here for each module as its story lands.

## Acceptance criteria

- [ ] Every setting has Ruby's name in camelCase and Ruby's default.
- [ ] `addCheck`, `enableCheck(check, { startAfter })`, `disableCheck`, `isCheckEnabled(check, { version })` and `skipDatabase` are ported.
- [ ] `removeIndex` is the only check off by default.
- [ ] The package registers its hook with `onLoad("active_record", …)` (`packages/activerecord/lib/base.ts:2290`).
- [ ] Tests in a `.trails.test.ts` file cover `isDeveloperEnv` with an app, with only `RACK_ENV`, and with neither; and `isCheckEnabled` before and after a `startAfter` version.
