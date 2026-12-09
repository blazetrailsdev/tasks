---
title: "devise-test-app-boot-replaces-test-setup-seats"
status: done
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-railtie-and-warden-mount
deps-rfc: []
est-loc: null
priority: null
pr: trails#11304
claim: "2026-12-09T19:52:51Z"
assignee: "devise-module-eval-reads-and-trailing-requires"
blocked-by: null
closed-reason: null
---

## Context

`useDeviseSchema` in `packages/devise/test/orm/active-record.ts` does by hand
what booting devise's test application does:

- stores the gem's translations (`packages/devise/lib/config/locales/en.ts`,
  from `vendor/devise/v5.0.4/config/locales/en.yml`) with
  `I18n.backend().storeTranslations`, where the engine's `config/locales` is
  loaded by `Devise::Engine` (`vendor/devise/v5.0.4/lib/devise/rails.rb`);
- seats `Devise.tokenGenerator`, which the `devise.secret_key` initializer
  builds (`vendor/devise/v5.0.4/lib/devise/rails.rb:40-49`);
- sets `Devise.secretKey` and `Devise.stretches = 1`, which
  `vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb:15-16,76`
  sets;
- defines the `users` and `admins` tables inline, where the test app has
  `vendor/devise/v5.0.4/test/rails_app/db/schema.rb` /
  `test/rails_app/db/migrate/20100401102949_create_tables.rb`.

The test models are mirrored under `packages/devise/test/trails-app/`
(`app/active-record/*.ts`, `lib/shared-*.ts`); the app's `config/`,
initializers, mailers, controllers and routes are not.

## Acceptance criteria

- The test app's `config/initializers/devise.ts` mirrors the Ruby initializer
  and is what sets `secretKey`, `stretches` and the other test settings.
- The token generator and the locale are seated by the ported railtie
  (story `devise-railtie-and-warden-mount`), not by test setup.
- The schema lives in the test app's `db/` mirror.
- `useDeviseSchema` keeps only what `test/orm/active_record.rb` does.
