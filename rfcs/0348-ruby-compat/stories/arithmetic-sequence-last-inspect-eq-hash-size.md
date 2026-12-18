---
title: "Enumerator::ArithmeticSequence: port last, inspect, ==/eql?, hash and size"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface with no caller"
---

## Context

trails#11164 ported `Enumerator::ArithmeticSequence` (`packages/ruby-compat/lib/enumerator.ts`) with only `begin`, `end`, `step`, `exclude_end?`, `first` (`arith_seq_first`, `vendor/ruby/v3.3.11/enumerator.c:3895`) and `each` (`arith_seq_each`, `:4322`). MRI defines the rest at `vendor/ruby/v3.3.11/enumerator.c:4643-4650`:

- `last` — `arith_seq_last`
- `inspect` — `arith_seq_inspect` (`((1..10).step(2))`, `(1.step(10, 2))`)
- `==` / `===` / `eql?` — `arith_seq_eq`
- `hash` — `arith_seq_hash`
- `size` — `arith_seq_size` (today inherited from `Enumerator`'s size callback)

`Numeric#step` without a block (`num_step`, `numeric.c`) also answers an ArithmeticSequence in MRI and is not yet wired.

## Acceptance criteria

- `ArithmeticSequence#last`, `inspect`, `==` (as `equals`, with `caseEquals`/`eql` per conventions), `hash`, `size` ported from the cited MRI bodies, at their converted names.
- `range-methods` compat-fuzz spec gains `last`, `inspect`, `==`, `size` arms on `(a..b).step(n)` and passes at seed 5.
