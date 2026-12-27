---
title: "to_i and to_f on text that starts with a colon answer a number"
status: draft
updated: 2026-12-27
rfc: "0000-ruby-symbols-in-data-positions"
cluster: values
packages: ["ruby-compat", "activemodel"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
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

`toI` and `toF` (`packages/ruby-compat/lib/numeric.ts:177,202`) raise `NoMethodError` for `":5"`, reading it as a
Symbol. MRI's `":5".to_i` is `0`. `IntegerType#cast(":5")` therefore answers `null`, where Rails'
`cast_value` answers `0` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/integer.rb:112-122`). The
value comes straight from a form field. `IntegerType#serialize` and `BigIntegerType#serialize`
(`packages/activemodel/lib/type/integer.ts:46`, `big-integer.ts:9`) test the colon too.

## Acceptance criteria

- [ ] `toI(":5")` is `0` and `toF(":5")` is `0.0`; a JS symbol raises MRI's `NoMethodError` message.
- [ ] `new IntegerType().cast(":5")` is `0`, and `cast(Symbol.for("five"))` is `null`.
- [ ] The colon tests in `integer.ts` and `big-integer.ts` are gone.
- [ ] `numeric.ts:688`'s coercion error keeps MRI's message for both a String and a Symbol.
