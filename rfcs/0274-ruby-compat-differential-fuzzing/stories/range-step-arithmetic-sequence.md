---
title: "Range#step answers an Enumerator::ArithmeticSequence"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11164
claim: "2026-12-05T18:05:50Z"
assignee: "grapheme-clusters-port-mri-grapheme-rules"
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
story, along with two more `step` arms over a non-Integer endpoint:

- **Rational begin.** `range.ts` sends a Rational through its `objSucc`
  branch and raises "can't iterate from Rational", where MRI steps it
  arithmetically: `(Rational(-7)..).step(2).first(3)` is
  `[(-7/1), -5.0, -3.0]` (`range_step`'s Float path after the first element).
- **Float begin, end or step.** `range.ts` accumulates `current += n`, where
  MRI's `ruby_float_step` (`numeric.c`) computes `beg + i * unit` over
  `ruby_float_step_size`'s count, so the two drift apart in the last bit, and
  `(7...7.75).step(1).to_a` is `[7.0]` in MRI against `[7]` here.

## Acceptance criteria

- [ ] `Enumerator::ArithmeticSequence` is ported (`enumerator.c`), and `Range#step` without a block answers one on the `range_step` numeric arms.
- [ ] `Range#step` steps a Rational begin arithmetically, and a Float range through `ruby_float_step`'s `beg + i * unit`.
- [ ] The `range-methods` spec's `CONVERGEABLE range-step-arithmetic-sequence` receipt is removed and the spec matches at seed 5, 2,000 cases.
