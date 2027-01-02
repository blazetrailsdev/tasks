---
title: 'toS of a primitive -0 answers "-0.0" where Integer#to_s answers "0"'
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: numbers
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12201
claim: "2027-01-02T01:51:47Z"
assignee: "big-decimal-rounds-an-integer-to-the-precision-argument"
blocked-by: null
closed-reason: null
---

## Context

`toS(-0)` on a primitive `-0` answers `"-0.0"` (`packages/ruby-compat/lib/object.ts:1768`: the integer fast path excludes `Object.is(flo, -0)` and falls into the Float formatter). `rbObjClass`'s doc (`object.ts:50-60`) says a primitive `-0` is an Integer, and only the boxed `new Number(-0)` is the Float `-0.0`, so `Integer#to_s` (`vendor/ruby/v3.3.11/numeric.c`, `int_to_s`) answers `"0"`. trails#9317 fixed `toI` returning `-0`, but any other JS integer arithmetic that yields `-0` (`0 * -1`, `Math.round(-0.4)`) still prints `-0.0`, as fugit's `to_long_s` did (`fugit/duration.rb:118`).

## Acceptance criteria

- [ ] `toS(-0)` answers `"0"`, and `toS(new Number(-0))` still answers `"-0.0"`.
- [ ] A ruby-compat trails test pins both.
- [ ] The comment on `floToS` (`object.ts:2726`), which says `-0` "stays a Float", gives the same contract as `rbObjClass`: a primitive `-0` is an Integer, and `new Number(-0)` is the Float.
- [ ] The PR gives a benchmark of the changed helper before and after, and it is not measurably slower.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`toS(-0)` answers `-0.0`; `Integer#to_s` answers `0`.
