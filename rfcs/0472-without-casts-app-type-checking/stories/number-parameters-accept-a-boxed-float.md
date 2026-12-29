---
title: "number-parameters-accept-a-boxed-float"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

A whole-valued `float` attribute is a boxed `Number` at run time (`rbDbl2num`, `packages/ruby-compat/lib/numeric.ts`). Framework methods that take a number miss it. For 1234.0 (found in review of trails#12011):

| Helper              | trails  | Rails           |
| ------------------- | ------- | --------------- |
| `numberToCurrency`  | `$1234` | `$1,234.00`     |
| `numberToRounded`   | `1234`  | `1234.000`      |
| `numberToHuman`     | `1234`  | `1.23 Thousand` |
| `numberToHumanSize` | `1234`  | `1.21 KB`       |

- `NumberConverter#validBigdecimal` (`packages/activesupport/lib/number-helper/number-converter.ts:116-120`) tests `typeof number === "number"` and returns null for a boxed Number. Rails: `when Float, Rational then number.to_d(0)` (`activesupport/lib/active_support/number_helper/number_converter.rb:181-190`).
- `parseFloat` (`packages/actionview/lib/helpers/number-helper.ts:132`) returns null for it, so `raise: true` raises and the result is not marked safe. Rails: `Float(number, exception: false)` (`actionview/lib/action_view/helpers/number_helper.rb:172-176`).

`float-attribute-is-boxed-number-but-typed-number` will type the attribute as a `Float`. Every framework parameter typed plain `number` then rejects a float column that Rails accepts, so those parameters have to admit it first.

## Converged shape

- Both sites unbox first: `number instanceof Number ? number.valueOf() : number`.
- ruby-compat exports `interface Float extends InstanceType<typeof Number>` with a private brand, and these parameters accept `number | Float`: `NumberLike` in `packages/actionview/lib/helpers/number-helper.ts:38`, `pluralize`'s count (`text-helper.ts:67`), `DistanceOfTimeInput` (`date-helper.ts:44`), ruby-compat `round` (`numeric.ts:37`), `increment` / `decrement` and their bang forms (`packages/activerecord/lib/base.ts:1887-1900`, Rails `activerecord/lib/active_record/persistence.rb:657-697`), `CounterCacheCounters`, and `Duration.seconds` through `Duration.years` (`packages/activesupport/lib/duration.ts:150-170`, which stores the value, so check its arithmetic too).

The attribute typing itself must also keep these working, each found in review of trails#12011 and working at its commit `a9bab6cce4`: `JsonValue` and the OpenAPI generator map `Float` to `number`; `lookupType` accepts it; the model generator leaves float columns undeclared; a float array writer accepts `number[]`.

## Acceptance criteria

- Each helper in the table prints Rails' output for a whole float, with a test on a boxed value.
- `numberToCurrency(value, { raise: true })` does not raise for a boxed value.
- Every parameter listed accepts a `Float` without a cast, pinned by a type test.
