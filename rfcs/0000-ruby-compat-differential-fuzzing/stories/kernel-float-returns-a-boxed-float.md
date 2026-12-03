---
title: "Kernel#Float returns a boxed Float, as rbDbl2num does"
status: draft
updated: 2026-12-03
rfc: "0000-ruby-compat-differential-fuzzing"
cluster: divergences
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`kernelFloat` (`packages/ruby-compat/lib/kernel-float.ts:29`) returns an
unboxed `number`, so `Float("1")` reads back as the Integer `1`: `rbInspect`
prints `1`, not `1.0`, and `Float === x` checks miss it. The rest of the
ruby-compat numeric tower returns a boxed `Number` for a Float (`rbDbl2num`).
compat-fuzz reports 1,299 of 2,000 `kernel-float` cases as `int_float`.
About 15 call sites in 8 packages read the result as a plain number.

MRI: `rb_convert_to_float` (`vendor/ruby/v3.3.11/object.c:3648`).

## Acceptance criteria

- [ ] An operator ruling on whether `kernelFloat` boxes its result.
- [ ] If yes: `kernelFloat` returns `rbDbl2num(...)`, and every caller is converged to read `.valueOf()` or to accept a boxed Float.
- [ ] The `kernel-float` spec reports no `int_float` cases.
