---
title: "compat-fuzz specs for Kernel#format, pp and inspect paths, converged"
status: draft
updated: 2026-12-03
rfc: "0000-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/kernel-format.ts` ports `sprintf` / `format`, and
`pp.ts` / `pretty-print.ts` port `pp`. Format directives (width, precision,
flags, `%g`, `%a`, `%b`, `%<name>s`) and float formatting are high-risk
divergence sites. `rbInspect` over nested values is another.

## Acceptance criteria

- [ ] A spec for `format`, with a generator over directive strings and matching arguments, at fixed seeds.
- [ ] Specs for `pp` / `PP.pp` output of nested Arrays and Hashes.
- [ ] A spec for `rbInspect` over nested Arrays and Hashes of scalars, compared with `inspect`.
- [ ] Each divergence is converged onto MRI (`sprintf.c`, `lib/pp.rb`, `lib/prettyprint.rb`, `array.c`/`hash.c` `inspect`) and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
