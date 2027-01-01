---
title: "A BigDecimal zero keeps its exponent word in + and -"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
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

A zero in bigdecimal keeps an exponent word, and `GetAddSubPrec`
(`vendor/ruby/v3.3.11/ext/bigdecimal/bigdecimal.c:1118`) reads it to size the
result of `+` and `-`. `VpSetZero` (`bigdecimal.h:284-286`) sets only `frac`,
`Prec` and the sign, so the exponent is whatever the zero was built with: 1 for
a literal, Integer or Float zero (`bigdecimal.c:3312` for the Integer).
A computed zero (`1.5 - 1.5`, `0 * 1e30`) and an underflowed literal gave 0 in
the cases run.

`BigDecimal._getAddSubPrec` (`packages/ruby-compat/lib/big-decimal.ts:794`)
derives the word from `exp`, which is 0 for every zero. The MaxPrec of the sum,
and so the digit count before the colon in `_dump`, then differs. The value is
the same. The count is in the bytes ActiveSupport's MessagePack writes, whose
BigDecimal type packs with `_dump`
(`packages/activesupport/lib/message-pack/extensions.ts:94`).

ruby 3.3.11 with bigdecimal 3.1.5, against trails:

| Expression                           | Ruby `_dump` | trails `_dump` |
| ------------------------------------ | ------------ | -------------- |
| `0 + 1.5`, `1.5 - 0`                 | `27:0.15e1`  | `36:0.15e1`    |
| `0 + 1e30`                           | `45:0.1e31`  | `54:0.1e31`    |
| `0 + 0.5`                            | `27:0.5e0`   | `18:0.5e0`     |
| `0 + 1e-10`                          | `36:0.1e-9`  | `27:0.1e-9`    |
| `(1.5 - 1.5) + 1.5` (already agrees) | `36:0.15e1`  | `36:0.15e1`    |

`*` agrees in every pair tried. The installed bigdecimal gem may be newer than
the vendored 3.1.5; pin it before comparing.

## Acceptance criteria

- [ ] A zero carries the exponent word MRI's does, per construction path
      (literal, Integer, Float, `_load`, computed, underflowed), and
      `_getAddSubPrec` reads it.
- [ ] `_dump` of `+` and `-` with a zero operand on either side equals
      bigdecimal 3.1.5's for every row above, pinned in a `*.trails.test.ts`
      that fails on the current code.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`(BigDecimal("0") + BigDecimal("1.5"))._dump` is `27:0.15e1` in Ruby and `36:0.15e1` in trails.

Left out of the RFC "Ruby values answer as MRI does", which puts native JS, speed and a smaller ruby-compat first. It changes the bytes of `_dump`, not the value. Start it when something compares those bytes.
