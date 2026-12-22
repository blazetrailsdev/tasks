---
title: "Create @blazetrails/devise-i18n, registered and parity-enrolled"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-setup
packages: ["devise-i18n"]
deps: ["vendor-devise-i18n-source"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:38Z"
assignee: "devise-i18n-package-setup"
blocked-by: null
closed-reason: null
---

## Context

Precedent `devise-vendor-and-package-setup` (trails#11253).

## Acceptance criteria

- [ ] `packages/devise-i18n` exists, published, depending on
      `@blazetrails/devise` and `@blazetrails/i18n`.
- [ ] One real port: `lib/devise-i18n/view_helpers.rb`
      (`devise_i18n_fix_model_name_case`, `:4-9`).
- [ ] `pnpm parity:api --package devise-i18n` reports the package.
