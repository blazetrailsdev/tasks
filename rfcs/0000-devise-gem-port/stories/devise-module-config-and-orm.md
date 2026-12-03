---
title: "devise: port the Devise module (lib/devise.rb), modules.rb, orm and small helpers"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: devise-core
packages: ["devise"]
deps: [devise-vendor-and-package-setup]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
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
