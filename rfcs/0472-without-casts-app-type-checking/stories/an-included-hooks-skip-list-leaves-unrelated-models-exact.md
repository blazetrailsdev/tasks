---
title: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - trails-tsc-reads-every-included-hook-macro
deps-rfc: []
est-loc: null
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

A concern whose `included` hook assigns `skipTimeZoneConversionForAttributes` makes the time columns of models that do not include it `TimeWithZone | Time`. The assignment is recorded as a write to `ActiveRecord::Base`, the type of the hook's receiver (`skipListFlags` in `packages/activerecord-cli/lib/type-virtualization/included-calls.ts`). trails#12074 types the models that include the concern exactly, and left the others as they were.

If two concerns set the list, a model that includes only one of them also gets the union.

Rails runs the hook against the including class only: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129-140`.

An unrelated model can be typed exactly only when every use of the concern is resolved. Uses that hide the including class: a loop over models or concerns, a spread, `import * as`, `export * as`, `import()`, a renamed `include`, `Acc[included](Post)`.

## Acceptance criteria

- A model that does not include the concern keeps `TimeWithZone` when every use of the concern in the program is resolved, in `trails-tsc` and the editor plugin.
- Every use listed above keeps `TimeWithZone | Time`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
