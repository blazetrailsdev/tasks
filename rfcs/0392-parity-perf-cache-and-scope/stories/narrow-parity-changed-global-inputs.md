---
title: "Narrow parity:changed GLOBAL_INPUTS so a parity-tooling edit does not void every unit pass"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: parity-perf-scope
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11554
claim: "2026-12-18T17:02:48Z"
assignee: "class-paths-residue-check-memoized-and-parallel"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/changed.ts` `GLOBAL_INPUTS` (:246) lists whole trees:
`packages/ruby-compat`, `packages/activesupport`, `packages/parity`. Any edit
under them (a test, a README, a lint rule no gate reads) invalidates every
recorded unit pass, so the next `pnpm parity:changed` reruns all units.

## Acceptance criteria

- [ ] `packages/parity` is narrowed to the files the gates execute (e.g. its
      `lib/` and the configs they load), excluding its tests and docs.
- [ ] `ruby-compat` and `activesupport` count only their `src/` (and
      `package.json`), not tests or docs.
- [ ] A test in `changed.test.ts` shows a test-only edit under each tree keeps a
      recorded pass, and a `src/` edit voids it.
