---
title: "Type::Decimal casts a binary String through its String arm"
status: claimed
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activemodel", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

`Type::Decimal#cast_value` on a binary String (`Uint8Array`, CLAUDE.md "A String has no encoding tag either") never terminates. `packages/activemodel/lib/type/decimal.ts` tests `typeof value === "string"` for Rails' `when ::String` arm, so bytes fall to the `else` arm, whose `this.castValue(toS(value))` gets the same `Uint8Array` back from `toS` and recurses. Verified on 2026-12-14 after trails#11420: `new DecimalType().cast(new TextEncoder().encode("1.5"))`, and `deserialize` / `serialize`, raise "Maximum call stack size exceeded".

Rails: `vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/decimal.rb`, `cast_value`: `when ::String` is `value.to_d rescue ArgumentError -> BigDecimal(0)`. Ruby answers `"1.5".b.to_d == 0.15e1`. A blob in a SQLite decimal column reaches this through `deserialize`.

trails#11420 converged the same gap in `type/integer.ts` and `type/big-integer.ts` (their String arms admit `Uint8Array`) and in ruby-compat's `toI` / `toF` (`packages/ruby-compat/lib/numeric.ts`).

## Acceptance criteria

- `cast_value`'s `when ::String` arm in `type/decimal.ts` takes a `Uint8Array`, through a `toD` that reads bytes as `String#to_d` does, as `toI` / `toF` now do. No new arm or helper in the type.
- A trails test covers `cast`, `deserialize` and `serialize` of binary `"1.5"` (1.5) and `"abc"` (0), and fails on the current code.
