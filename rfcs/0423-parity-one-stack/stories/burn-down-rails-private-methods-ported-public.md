---
title: "burn-down-rails-private-methods-ported-public"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11960
claim: "2026-12-27T17:40:00Z"
assignee: "alias-takes-its-targets-visibility-in-rails-api"
blocked-by: null
closed-reason: null
---

## Context

`parity:api:visibility` (story `add-visibility-parity-gate`) found 176
Rails-private or protected methods whose port is public and has no `@internal`,
in 32 packages. The largest marks are `chat` 47, `pundit` 16, `trailties` 16 and
`devise` 11. `pnpm parity:api:visibility --report` lists each one with its Ruby
`file:line`.

95 of them are members of an object literal, which `rails-private-jsdoc` does
not visit. Examples:

- `Predications.groupingAny` in `packages/arel/lib/predications.ts`, private at
  `vendor/rails/v8.1.4.1/activerecord/lib/arel/predications.rb:232`.
- `Callbacks.haltedCallbackHook` in `packages/activesupport/lib/callbacks.ts`,
  private at
  `vendor/rails/v8.1.4.1/activesupport/lib/active_support/callbacks.rb:150`.

A module that a class mixes in answers `publicInstanceMethods` with these names,
so a computed delegate list would forward them where Rails forwards nothing.

## Acceptance criteria

- [ ] Each listed member is `private` / `protected` and `@internal`, or sits in its
      module's private section (`docs/porting/visibility.md`).
- [ ] `pnpm parity:api:visibility:tighten` leaves no `visibility-mark.json` for the
      packages converged, and no other mark rises.
