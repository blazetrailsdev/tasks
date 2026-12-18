---
title: "ruby-compat-core-cycle-deadlocks-concurrent-vite-node-entry"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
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
closed-reason: "triage 2026-12-18: duplicate of ruby-compat-variable-reads-toplevel-at-module-eval"
---

## Context

Found while working `ruby-compat-variable-reads-toplevel-at-module-eval` (trails#11106). A vitest
globalSetup probe that concurrently imports `@blazetrails/ruby-compat/dir` and
`@blazetrails/ruby-compat/include` (wired into the `trailties` project's `globalSetup` in
`vitest.config.ts`) deadlocks: vitest exits 0 having run nothing. Each import alone completes.

- Switching `packages/ruby-compat/lib/variable.ts` to read `TopLevel` / `classpaths` from the
  zero-import `classpath.ts` does not fix it.
- Removing the `include.ts` ↔ `variable.ts` edge (the only cycle that contains `include.ts`)
  does not fix it either.
- `DEBUG='vite-node:*'` shows the last executed module is `packages/ruby-compat/lib/regexp.ts`,
  after `array.ts` and `rb-equal.ts`. Both entry chains reach the larger strongly connected
  component around `object.ts` / `array.ts` / `rb-equal.ts` / `regexp.ts` at different nodes, and
  vite-node's concurrent execution waits on each chain's pending module.

## Acceptance criteria

- [ ] Find the cycle edges in that component that run at module evaluation, and remove them or
      move them to a shape sanctioned in root CLAUDE.md § "Call-time constant resolution".
- [ ] The concurrent dir + include globalSetup probe completes, and it deadlocks on the baseline.
