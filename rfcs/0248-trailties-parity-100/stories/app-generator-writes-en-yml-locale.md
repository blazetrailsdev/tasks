---
title: "app-generator-writes-en-yml-locale"
status: done
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11653
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The app generator writes `config/locales/en.json`
(`packages/trailties/lib/generators/trails/app/templates/config/locales/en.json`), where Rails
writes `config/locales/en.yml`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/locales/en.yml`).
`i18n_test.rb:56-84` asserts `#{app_path}/config/locales/en.yml` on the load path, so
`packages/trailties/test/application/initializers/i18n.test.ts` asserts `en.json` instead, and
`paths.test.ts:69` / `app-generator.test.ts:1451` follow the same deviation. The `config/locales`
glob (`packages/trailties/lib/engine/configuration.ts:61`) reads `yml` since the i18n bundle PR.

## Acceptance criteria

- [ ] `trails new` writes `config/locales/en.yml` with Rails' template content.
- [ ] The i18n, paths and app-generator tests assert `en.yml` as Rails does.
