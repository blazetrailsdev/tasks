---
title: "numeric-casts-read-colon-prefixed-input-as-a-symbol"
status: in-progress
updated: 2026-12-28
rfc: "0295-activemodel"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12000
claim: "2026-12-28T23:08:06Z"
assignee: "numeric-casts-read-colon-prefixed-input-as-a-symbol"
blocked-by: null
closed-reason: null
---

## Context

A user-supplied string starting with `:` (and longer than `":"`) is read as a
Ruby Symbol by the integer and float casts, because a Symbol is spelled as a
colon-prefixed string and `isSymbol`
(`packages/ruby-compat/lib/symbol.ts:28`) cannot tell the two apart. In Rails
form input is always a `String`, so it takes the String arm.

**Integer.** Rails' `when ::String` arm calls `str.to_i`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/integer.rb:116-118`),
so `":abc"` casts to `0`. `castValue`
(`packages/activemodel/lib/type/integer.ts:92`) enters its string arm but calls
ruby-compat's generic `toI` (`packages/ruby-compat/lib/numeric.ts:169`), which
raises `NoMethodError` for a Symbol; the `catch` turns that into `null`.

The `null` then matters to `allowNil`. `EachValidator#validate` skips a nil
value under `allow_nil` before it reads the raw value
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/validator.rb:152-154`), so
`validates("age", { numericality: { greaterThan: 0 }, allowNil: true })` accepts
`":abc"` and `":-5"`, where Rails adds "is not a number". Without `allowNil` the
value is rejected correctly.

**Float.** Rails' `else value.to_f`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/float.rb:60`) gives
`0.0`. `castValue` (`packages/activemodel/lib/type/float.ts:29-40`) calls
`toF`, which raises `NoMethodError: undefined method 'to_f' for an instance of
Symbol` out of the attribute read, so bad input is an unhandled error.

**Serialize.** `IntegerType#serialize` (`integer.ts:46`) and
`BigIntegerType#serialize` (`big-integer.ts:9`) exclude `isSymbol(value)` from
their string arm. Both spellings give `null` today; once the cast returns `0`,
leaving the exclusion would serialize `":abc"` as `0`, where Rails' String arm
returns nil (`integer.rb:71-75`).

`DecimalType` is not affected: `":abc"` casts to `0.0`.

## Converged shape

A string reaching these casts is a Ruby `String`. The string arms call
`String#to_i` / `String#to_f` (`rbStrToI` / `rbStrToF`) and not the generic
sends, and the `!isSymbol(value)` exclusions in the two `serialize` bodies go.
Keep `toI` / `toF` themselves raising for a Symbol.

## Acceptance criteria

- `IntegerType` and `BigIntegerType` cast `":abc"` and `":5"` to `0`, and
  serialize both to `null`.
- `FloatType` casts `":abc"` to `0.0` and does not raise.
- An Active Record model with `numericality: { greaterThan: 0 }, allowNil: true`
  on an integer column is invalid for `":abc"` and `":-5"`, with "is not a
  number".
- Regression tests live in the matching `.trails.test.ts` files and fail on the
  code before the fix.
- `pnpm parity:api:calls` and `pnpm parity:api:calls:args` add no rows.
