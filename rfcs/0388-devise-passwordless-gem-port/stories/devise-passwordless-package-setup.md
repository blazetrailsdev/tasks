---
title: "Create @blazetrails/devise-passwordless, registered and parity-enrolled"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-setup
packages: ["devise-passwordless"]
deps: ["vendor-devise-passwordless-source"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:28Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

Precedent `devise-vendor-and-package-setup` (trails#11253). RFC § Design 1 and
Open question 2: this source's Ruby files share `lib/devise/**` with devise.

## Acceptance criteria

- [ ] `packages/devise-passwordless` exists, published, depending on
      `@blazetrails/devise`, `@blazetrails/globalid`,
      `@blazetrails/activesupport`.
- [ ] One real port: `lib/devise/passwordless/version.rb` and the error classes
      of `lib/devise/passwordless.rb:12-16`.
- [ ] `pnpm parity:api --package devise-passwordless` reports the package and
      `pnpm parity:api --package devise` is unchanged (no cross-crediting).
