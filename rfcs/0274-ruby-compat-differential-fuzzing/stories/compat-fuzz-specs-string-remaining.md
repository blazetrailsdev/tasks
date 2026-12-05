---
title: "compat-fuzz specs for the remaining lib/string methods, converged"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11149
claim: "2026-12-05T10:14:12Z"
assignee: "compat-fuzz-specs-string-remaining"
blocked-by: null
closed-reason: null
---

## Context

trails#11066 covered about 25 String methods. `packages/ruby-compat/lib/string/`
ports more that have no spec, for example `center`/`ljust`/`rjust`, `squeeze`,
`count`, `delete`, `each_line`/`lines`, `scan`, `sub`/`gsub` with string
patterns, `upto`, `ord`, `chars`, and `start_with?` with a Regexp.

## Acceptance criteria

- [ ] One spec per ported String method with an MRI counterpart and no spec yet.
- [ ] Each divergence is converged onto MRI (`vendor/ruby/v3.3.11/string.c`) and pinned in a `*.trails.test.ts` regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
