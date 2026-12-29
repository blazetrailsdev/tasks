---
title: "type-tests-for-the-command-line-packages"
status: draft
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`activerecord-cli`, `ember-cli-trails` and `omniauth-rails-csrf-protection` are on `parity/type-tests-pending.json`. The first two are mostly commands with a small programmatic API (`packages/activerecord-cli/README.md:194-240`); the last is one trailtie and `TokenVerifier` (`packages/omniauth-rails-csrf-protection/lib/trails-csrf-protection.ts`).

## Acceptance criteria

- Each of the three has a type test of the functions its README names.
- The three leave `parity/type-tests-pending.json`.
