---
title: "ruby-compat: sprintf of a primitive -0 writes the sign Integer 0 has not"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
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
closed-reason: null
---

## Context

A primitive `-0` is an Integer in ruby-compat (`rbObjClass`, `packages/ruby-compat/lib/object.ts`), and the Float `-0.0` is the boxed `new Number(-0)`. `toS(-0)` follows that contract since the story `to-s-of-primitive-negative-zero-is-integer-zero`. `sprintf` does not: the `f` conversion's Integer arm excludes `-0` (`packages/ruby-compat/lib/kernel-format.ts:594-597`, `Number.isInteger(val) && !Object.is(val, -0)`), and the other float conversions write the sign of a primitive `-0` (`:640`, `if (fval < 0 || Object.is(fval, -0)) sc = "-"`).

MRI's `f` conversion takes a Fixnum through the Integer arm (`vendor/ruby/v3.3.11/sprintf.c`, `case 'f'`), and `0 * -1` is the Integer `0`.

    format("%f|%.1f|%g", 0 * -1, 0 * -1, 0 * -1)   # MRI: 0.000000|0.0|0    trails: -0.000000|-0.0|-0

## Acceptance criteria

- [ ] `sprintf("%f|%.1f|%g|%e", -0, -0, -0, -0)` carries no sign, and each conversion of `new Number(-0)` still writes `-`.
- [ ] A ruby-compat trails test pins both, with the values MRI answers for `0` and `-0.0`.
