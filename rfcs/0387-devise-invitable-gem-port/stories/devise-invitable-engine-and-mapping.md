---
title: "devise_invitable: port the Engine, Mapping, ParameterSanitizer and Controllers::Helpers"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-controllers-mailer
packages: ["devise-invitable"]
deps: ["devise-invitable-config-and-add-module"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11727
claim: "2026-12-22T21:08:48Z"
assignee: "devise-invitable-engine-and-mapping"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise_invitable/rails.rb` (30): deprecator initializer (`:4-8`),
`on_load(:action_controller) { include DeviseInvitable::Controllers::Helpers }`
(`:14-16`), the mailer include (`:21-23`), and the `after_initialize`
prepends of `DeviseInvitable::Mapping` / `ParameterSanitizer` (`:25-28`).
Plus `mapping.rb` (13), `parameter_sanitizer.rb` (38),
`controllers/helpers.rb` (25). RFC Open question 1: `Devise::Mailers::Helpers` is marked reopenable for the mailer include.

## Acceptance criteria

- [ ] `DeviseInvitable::Engine` is a trailties `Engine` subclass with the three
      initializers in Rails' order.
- [ ] `Devise::Mailers::Helpers` carries `[reopenable]: true` with a
      `@noRailsEquivalent PERMANENT` receipt citing CLAUDE.md, "A reopenable
      module"; `DeviseInvitable::Mailer`'s members are defined with
      `rbModDefineMethod` and reach a `Devise::Mailer` loaded before the engine.
- [ ] Mapping and ParameterSanitizer are `prepend()`ed, never copied onto a
      carrier; their `super` reaches devise's methods.
- [ ] `test/functional/controller_helpers_test.rb` (10) and
      `test/routes_test.rb` (5) ported and passing.
