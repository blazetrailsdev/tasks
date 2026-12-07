---
title: "useragent: full parity enrollment at zero debt"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: useragent
packages: [useragent, parity]
deps:
  - useragent-land-on-main
  - useragent-remaining-browsers
  - useragent-windows-media-player-spec
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11226
claim: "2026-12-07T13:34:35Z"
assignee: "test-compare-ruby-collects-shared-examples-for"
blocked-by: null
closed-reason: null
---

## Context

`parity.config.ts:112` `enrollment` holds the per-gate package lists
(`protocolDefinition`, `protocolCall`, `rubyCompatCalls`, `namingShape`,
`callArgsNaming`); `useragent` is in none of them on main (the package is not
on main yet). The per-package mark gates (`parity:api:extra:gate`,
`parity:api:params`, `parity:api:predicates`, `parity:modules`,
`parity:promises`, the call-mismatch baselines, `rails-private-jsdoc` /
`unbacked-internal-needs-receipt` enrollment) are enumerated in
`docs/parity-gates.md`; use that file as the checklist, not this list.

## Acceptance criteria

- [ ] `pnpm parity:api --package useragent` reports 100% (every Ruby
      method in `vendor/useragent/v0.16.11/lib` matched).
- [ ] `pnpm parity:test` reports 100% for useragent (every `it` in
      `vendor/useragent/v0.16.11/spec` matched, assertions included).
- [ ] `useragent` added to every `enrollment` list in `parity.config.ts` and
      every enrollment set / mark file named in `docs/parity-gates.md`, each mark
      at 0, with zero baseline rows and zero `CONVERGEABLE` receipts in the
      package.
- [ ] `pnpm parity:changed` green for useragent.
