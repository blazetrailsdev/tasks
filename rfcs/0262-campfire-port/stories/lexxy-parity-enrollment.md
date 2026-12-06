---
title: "lexxy: enroll in the parity gates"
status: in-progress
updated: 2026-12-06
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["lexxy", "parity"]
deps: ["lexxy-extract-to-own-pr"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11185
claim: "2026-12-06T05:12:10Z"
assignee: "lexxy-parity-enrollment"
blocked-by: null
closed-reason: null
---

## Context

`vendor/sources.ts` registers lexxy (`libPath: "lib"`), but `packages/lexxy` has not been run through the gate stack in CLAUDE.md's "Before you open the PR". The gem's `lib/` has the engine, the ActionText helper reopens and the attachables; its `app/` (helpers, models) may also need ports or permanent unported-files rows.

## Acceptance criteria

- `pnpm parity:changed` scoped to lexxy is green with no new baseline rows.
- `pnpm parity:api` reports lexxy's ported files and methods matched; unported files are either ported or carry a reasoned unported-files row.
- `pnpm parity:test` matches the ported tests.
- `pnpm parity:api:extra --package lexxy` is empty or receipted.
