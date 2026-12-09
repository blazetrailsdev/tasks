---
title: "Port Pagy::I18n, plural rules and locales"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-helpers
packages: ["pagy", "i18n"]
deps: ["pagy-vendor-and-package"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11300
claim: "2026-12-09T18:18:58Z"
assignee: "pagy-i18n"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `modules/i18n/**`, `gem/locales/*.yml` (40) vendored verbatim; `:i18n` delegation to `@blazetrails/i18n`.

## Acceptance criteria

- i18n, locales and p11n tests (46) pass.
