---
title: "compat-fuzz specs for lib/hash and rb-hash, converged"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: [compat-fuzz-wire-carries-structured-values]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11138
claim: "2026-12-05T04:28:42Z"
assignee: "compat-fuzz-specs-hash"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/hash.ts` and `rb-hash.ts` port Hash methods and
`Object#hash`. Ordering, `compare_by_identity`, default procs, and the
`inspect` of nested and recursive hashes are likely divergence sites.

Scope: the wire format carries acyclic hashes only, so fuzzing covers
ordering, key types, nesting and `compare_by_identity` on generated inputs.
Recursive `inspect` and default procs cannot cross the wire. This story pins
them with hand-written regression tests against values taken from `ruby`, not
with specs.

## Acceptance criteria

- [ ] One spec per ported Hash method with an MRI counterpart (`hash.c`).
- [ ] Each divergence is converged onto MRI and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
