---
title: "The Devise extensions have type tests"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages:
  ["devise-i18n", "devise-invitable", "devise-passwordless", "devise-security", "devise-two-factor"]
deps: ["gem-model-macros-registered-with-trails-tsc", "devise-model-modules-have-no-public-types"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12167
claim: "2027-01-01T15:26:10Z"
assignee: "trails-tsc-resolves-a-macros-class-through-its-import"
blocked-by: null
closed-reason: null
---

## Context

`devise-i18n`, `devise-invitable`, `devise-passwordless`, `devise-security` and `devise-two-factor` are on `parity/type-tests-pending.json`. `packages/devise/dx-tests/readme.test-d.ts:1` covers `Devise.setup` only: the members `this.devise("databaseAuthenticatable", …)` gives a model have no public type until RFC 0385's `devise-model-modules-have-no-public-types` lands, and `gem-model-macros-registered-with-trails-tsc` makes `trails-tsc` add them. The README of `devise-two-factor` fails for the same reason (`packages/devise-two-factor/README.md:77-131`).

## Acceptance criteria

- Each of the five has a type test of the options it adds to `Devise.setup` and of the members it adds to a model, the latter in `dx-tests/virtualized/`.
- The five leave `parity/type-tests-pending.json`.
- `devise-two-factor` leaves `parity/readme-typecheck-pending.json`.
