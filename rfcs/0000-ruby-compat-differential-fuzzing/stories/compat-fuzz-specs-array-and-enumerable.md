---
title: "compat-fuzz specs for lib/array and lib/enumerable, converged"
status: draft
updated: 2026-12-03
rfc: "0000-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: [compat-fuzz-wire-carries-structured-values]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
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
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses.
