---
title: "compat-fuzz specs for lib/array and lib/enumerable, converged"
status: in-progress
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: [compat-fuzz-wire-carries-structured-values]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11112
claim: "2026-12-04T19:46:26Z"
assignee: "base64-decode-answers-uint8array"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/array.ts` and `enumerable.ts` port Array and
Enumerable methods as free functions (`partition`, `each_slice`, `flatten`,
`product`, `transpose`, `pack`, `sum`, `minmax`, `chunk_while`, `tally`, and
others). None has a compat-fuzz spec.

## Acceptance criteria

- [ ] One spec per ported method with an MRI counterpart (`array.c`, `enum.c`).
- [ ] Each divergence is converged onto MRI and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
