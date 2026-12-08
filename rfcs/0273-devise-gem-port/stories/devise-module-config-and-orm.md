---
title: "devise: port the Devise module (lib/devise.rb), modules.rb, orm and small helpers"
status: in-progress
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise"]
deps: [devise-vendor-and-package-setup]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11267
claim: "2026-12-08T18:14:24Z"
assignee: "devise-module-config-and-orm"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise.rb` (533 lines): ~60 `mattr_accessor` config options,
`setup`, `add_module`, `add_mapping`, `warden`, `omniauth`,
`secure_compare`, `friendly_token`, `ALL` / `CONTROLLERS` / `ROUTES`
/ `STRATEGIES` / `URL_HELPERS`. Also `modules.rb` (30), `delegator.rb`,
`time_inflector.rb`, `orm.rb` (80), `orm/active_record.rb`.

## Acceptance criteria

- All files ported; `mattr_accessor` via activesupport's port.
- `test/devise_test.rb` (114) ported and passing.
- Its first test registers the package for running: `packages/devise/tsconfig.test.json` (plus the root `tsconfig.json` reference), a vitest project include for `packages/devise/test/**/*.test.ts`, and a CI lane (beside `packages/responders` in `ci.yml`), so devise tests cannot land unrun (trails#11253 deferred these).
