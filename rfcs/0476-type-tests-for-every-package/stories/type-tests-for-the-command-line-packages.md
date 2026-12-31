---
title: "The command-line packages have type tests"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["activerecord-cli", "ember-cli-trails", "omniauth-rails-csrf-protection"]
deps: ["guard-every-package-has-a-type-test"]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12100
claim: "2026-12-31T01:00:02Z"
assignee: "callback-objects-and-listeners-type-their-parameters"
blocked-by: null
closed-reason: null
---

## Context

`activerecord-cli`, `ember-cli-trails` and `omniauth-rails-csrf-protection` are on `parity/type-tests-pending.json`. The first two are mostly commands with a small programmatic API (`packages/activerecord-cli/README.md:194-240`); the last is one trailtie and `TokenVerifier` (`packages/omniauth-rails-csrf-protection/lib/trails-csrf-protection.ts`).

## Acceptance criteria

- Each of the three has a type test of the functions its README names.
- The three leave `parity/type-tests-pending.json`.
