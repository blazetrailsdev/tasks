---
title: "Test the dry run's candidate @inlinedFrom warn arm and skeleton-row guard"
status: in-progress
updated: 2026-12-08
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11259
claim: "2026-12-08T12:24:26Z"
assignee: "bump-dry-run-candidate-arms-tested"
blocked-by: null
closed-reason: null
---

## Context

trails#11245 changed two bump dry-run arms without tests (reviewer finding, non-blocking):

- `packages/parity/lib/api-compare/compare.ts` (~7191-7200): with
  `API_COMPARE_BUMP_CANDIDATE=1`, an `@inlinedFrom` that pairs no Rails method
  or `initialize` is `console.warn`ed instead of thrown. `dry-run.ts` sets the
  variable for the candidate `runSteps` pass only.
- `packages/parity/lib/bump-dry-run/dry-run.ts` (~493): the
  `call-skeletons.json` attribution filter drops rows without `ruby`/`ts`
  arrays, because `gateRows` also collects `uncomparedArmTags` entries
  (they carry `package`/`tsFile`), and `compareArms` crashed on them.

## Acceptance criteria

- A test pins that the uncompared-`@inlinedFrom` check throws by default and
  warns (and the compare completes) under `API_COMPARE_BUMP_CANDIDATE=1`.
- A test pins that the skeleton attribution ignores an `uncomparedArmTags`
  entry and still attributes a real skeleton row with a missing `throw` arm.
