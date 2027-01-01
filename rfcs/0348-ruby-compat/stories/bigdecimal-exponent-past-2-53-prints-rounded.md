---
title: "A BigDecimal exponent past 2**53 prints rounded"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: ["big-decimal-zero-keeps-its-exponent-word"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`BigDecimal` holds its exponent as a JS `number` (`private exp` and the `Number(exp)` at the end of `parse`, `packages/ruby-compat/lib/big-decimal.ts`), so an exponent past 2\*\*53 loses its last digits. bigdecimal 3.1.5 holds a `SIGNED_VALUE`, which `VpCtoV` fills (`vendor/ruby/v3.3.11/ext/bigdecimal/bigdecimal.c`), and accepts an exponent up to 1024819115206086200.

`BigDecimal("1e1024819115206086200").to_s` is `0.1e1024819115206086201` in Ruby. Here the exponent prints rounded to the nearest double, in `to_s`, `_dump`, `exponent` and `inspect`.

Compare against bigdecimal 3.1.5 (`gem "bigdecimal", "3.1.5"`): plain `require "bigdecimal"` can load a newer installed gem, whose limit differs.

Found by the msgpack fuzzer work in trails#12064.

## Acceptance criteria

- `to_s`, `_dump` and `exponent` print every digit of an exponent between 2\*\*53 and 1024819115206086200, positive and negative.
- `exponent()` answers a `number` while it is safe and a `bigint` past that, as other Integers here do.
- No measurable cost to `new BigDecimal(string)` or arithmetic at ordinary exponents, with a benchmark in the PR.
- The new cases fail before the change.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`BigDecimal("1e1024819115206086200")` prints `0.1e1024819115206086201` in Ruby and `0.1e1024819115206086100` in trails. This story edits the same exponent code as `big-decimal-zero-keeps-its-exponent-word`, so it comes after it.

Left out of the RFC "Ruby values answer as MRI does", which puts native JS, speed and a smaller ruby-compat first. It matters only for an exponent past 2\*\*53. Start it when a caller holds one.
