---
title: "Close out parity and document the package"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-close
packages: ["aasm"]
deps:
  [
    "aasm-method-types",
    "aasm-state-and-transition-specs",
    "aasm-callback-specs",
    "aasm-callback-multiple-specs",
    "aasm-inspection-specs",
    "aasm-namespace-and-subclass-specs",
    "aasm-activerecord-multiple-specs",
    "aasm-localizer-specs",
    "aasm-model-type-generator",
    "aasm-test-helpers",
    "aasm-generator",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

Runs once everything else has landed.

## Acceptance criteria

- [ ] `pnpm parity:api` and `pnpm parity:test` are at 100% for `aasm`, less the permanent rows in RFC § Non-goals. No baseline rows.
- [ ] The README opens with awaiting `mayRun()`. It covers installation, the differences from Ruby (RFC § 2 and § 4), what is async, and that two events on one record at once are not refused (RFC § 5).
- [ ] The package list in the root README includes the new package.
