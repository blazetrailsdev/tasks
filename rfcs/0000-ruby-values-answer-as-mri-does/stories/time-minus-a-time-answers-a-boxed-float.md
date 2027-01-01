---
title: "Time#- with a Time answers a Float"
status: draft
updated: 2026-12-28
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Time#-` with a Time operand answers a Float in MRI, through `rb_Float`
(`vendor/ruby/v3.3.11/time.c:4489` `time_minus`), so `Time.at(1000) - Time.at(0)` is
`1000.0`. `packages/date/lib/time.ts:1874-1881` `Time#minus` answers `toF()`, an
unboxed `number`, and a whole one is an Integer to ruby-compat
(`rbFloatTypeP`, `packages/ruby-compat/lib/numeric.ts:251`). `rbDbl2num` boxes a
whole Float for that reason.

One visible effect: `rand(Time.at(0).utc..Time.at(1000).utc)` draws a whole
number of seconds. After `srand(42)` ruby 3.3.11 answers 00:06:14 and trails'
`kernelRand` 00:01:42.

## Acceptance criteria

- [ ] `Time#minus` with a Time operand answers `rbDbl2num` of the difference, and
      each caller that compares the result with `===` or `typeof` reads it as a
      Float.
- [ ] A trails test pins the seeded `kernelRand` over a whole-second Time Range
      against ruby 3.3.11.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

trails answers a plain number, which reads as the Integer 1000 where Ruby has `1000.0`.
