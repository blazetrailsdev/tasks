---
title: "compat-fuzz wire format carries Range, Set, Rational, Complex, BigDecimal and Struct values"
status: done
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: tooling
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11092
claim: "2026-12-04T14:46:28Z"
assignee: "compat-fuzz-specs-stdlib-helpers"
blocked-by: null
closed-reason: null
---

## Context

The compat-fuzz wire format (`packages/ruby-compat/fuzz/wire.ts`,
`fuzz/runner.rb`) carries nil, booleans, numbers, strings, symbols, bytes,
arrays and hashes, and anything else as an opaque `obj` compared only by
`inspect`. Specs for Range, Set, Rational, Complex, BigDecimal and Struct
methods (`compat-fuzz-specs-numeric-tower`, `compat-fuzz-specs-set-and-struct`,
`compat-fuzz-specs-array-and-enumerable`, `compat-fuzz-specs-hash`) need those values as inputs and as structurally compared outputs.

## Acceptance criteria

- [ ] `wire.ts` and `runner.rb` encode and decode Range (with `exclude_end`), Set, Rational, Complex, BigDecimal and Struct instances.
- [ ] `gen.ts` has a generator for each.
- [ ] Existing specs still report the same counts at seed 5.

## Verification

```sh
pnpm compat:fuzz run --seed 5 --count 2000 --iterations 0   # same counts as before the change
```
