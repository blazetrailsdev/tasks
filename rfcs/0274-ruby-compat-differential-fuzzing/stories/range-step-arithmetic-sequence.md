---
title: "Range#step answers an Enumerator::ArithmeticSequence"
status: draft
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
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

`Range#step` without a block answers an `Enumerator::ArithmeticSequence` when
the range is numeric or beginless with a numeric end
(`vendor/ruby/v3.3.11/range.c:439-466` `range_step`, `rb_arith_seq_new`).
`packages/ruby-compat/lib/range.ts` `step` answers a plain generator, so
`(..7).step(2).first(3)` raises `TypeError: can't iterate from NilClass` in
trails where MRI raises `TypeError: nil can't be coerced into Integer` from the
arithmetic sequence's `first` (`enumerator.c` `arith_seq_first`). The
`range-methods` compat-fuzz spec receipts these cases `CONVERGEABLE` to this
story.

## Acceptance criteria

- [ ] `Enumerator::ArithmeticSequence` is ported (`enumerator.c`), and `Range#step` without a block answers one on the `range_step` numeric arms.
- [ ] The `range-methods` spec's `CONVERGEABLE range-step-arithmetic-sequence` receipt is removed and the spec matches at seed 5, 2,000 cases.
