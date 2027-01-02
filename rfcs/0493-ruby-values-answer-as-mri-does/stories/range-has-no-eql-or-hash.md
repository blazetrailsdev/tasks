---
title: "ruby-compat: port Range#eql? and Range#hash"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12201
claim: "2027-01-02T01:51:47Z"
assignee: "big-decimal-rounds-an-integer-to-the-precision-argument"
blocked-by: null
closed-reason: null
---

## Context

`Range` (`packages/ruby-compat/lib/range.ts:332`) ports `Range#==` as `equals`, and has no `eql` and no `hash`. MRI
defines both: `range_eql` and `range_hash` (`vendor/ruby/v3.3.11/range.c:251`, `:272`). Without `eql`, `rbEql` answers
false for two separately built ranges, so equal ranges stay two Set members and two Hash keys.

    Set.new([1..2, 1..2]).size          # MRI: 1    trails: 2
    Set.new([1.0..2.0, 1.0..2.0]).size  # MRI: 1    trails: 2
    (1..2).eql?(1.0..2.0)               # MRI: false, while == is true

Found in the review of trails#12001, which made `rbHash` hash a boxed Float by value and deleted the msgpack parity
boundary for whole Floats. That boundary also hid a repeated Range of whole Floats. An Integer range fails the same way
and never had a boundary, so `pnpm fuzz:msgpack` can report either.

Converged shape: `Range#eql(other)` compares `begin` and `end` with `rbEql` and `excludeEnd` with `===`, after the same
`instanceof Range` guard as `equals`. `Range#hash()` folds `excludeEnd`, `rbHash(begin)` and `rbHash(end)`, so ranges
that are `eql?` hash alike.

## Acceptance criteria

- [ ] `Range#eql?` and `Range#hash` are ported in `packages/ruby-compat/lib/range.ts` from `range.c:251` and `:272`.
- [ ] Equal Integer, Float and String ranges are one Set member and one Hash key. `1..2` and `1...2` stay two, and so do `1..2` and `1.0..2.0`.
- [ ] `(1..2) == (1.0..2.0)` stays true.
- [ ] A msgpack corpus case for a Set with a repeated Range asserts the gem's bytes.
- [ ] The PR gives a benchmark of the changed helper before and after, and it is not measurably slower.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Two equal ranges used as keys give 2 entries in trails and 1 in Ruby.
