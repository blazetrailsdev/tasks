---
title: "Assert the whole core sharing of an empty parity:changed plan"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11901
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/test/changed.test.ts`, "gives the count gates no share of the cores, and streams a lone
unit", checks `sharing` (`packages/parity/lib/changed.ts`) for a run with no unit. In trails#11883 the
assertion was narrowed to `.atOnce` on a hand-built empty schedule, so it no longer covers `lists` and
`held`, nor that `steps` builds an empty schedule from an empty plan. The code is right; only the
coverage shrank.

## Acceptance criteria

- [ ] The test again asserts `sharing(steps(plan([], new Set()), false), 4)` equals `{ lists: 0, atOnce: 0, held: new Set() }`.
