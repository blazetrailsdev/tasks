---
title: "compat-fuzz specs for Set and Struct, converged"
status: in-progress
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: [compat-fuzz-wire-carries-structured-values]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11112
claim: "2026-12-04T19:46:26Z"
assignee: "base64-decode-answers-uint8array"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/set.ts` and `struct.ts` port `Set` (set algebra,
`subset?`, `inspect`, `to_a` order) and `Struct` (`new` with `keyword_init`,
`members`, `to_h`, `==`, `inspect`). Neither has a spec. The wire format gains
both in `compat-fuzz-wire-carries-structured-values`.

## Acceptance criteria

- [ ] One spec per ported Set and Struct method with an MRI counterpart (`lib/set.rb`, `struct.c`).
- [ ] Each divergence is converged onto MRI and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
