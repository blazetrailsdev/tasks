---
title: "devise-security: port lib/devise-security.rb, Compatibility and the DatabaseAuthenticatable patch"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-package-setup"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:02Z"
assignee: "devise-security-config-add-module-and-compatibility"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise-security.rb` (118): `mattr_accessor`s with defaults (`:15-90`),
autoloads (`:96-99`), the eight `add_module` calls (`:104-111`).
`models/compatibility.rb` (15) + `compatibility/active_record_patch.rb` (41),
`models/database_authenticatable_patch.rb` (36). RFC § Design 3, Open
question 3.

## Acceptance criteria

- [ ] Accessors on `Devise` under camelCased Rails names with Rails' defaults.
- [ ] The seven modules with a model file registered in Rails' order;
      `:session_non_transferable` (`:108`) is not registered and carries a
      `@missingRailsCall` receipt at that site (RFC Open question 3).
- [ ] `test/test_compatibility.rb` (2) and
      `test/test_database_authenticatable_patch.rb` (8) ported and passing.
