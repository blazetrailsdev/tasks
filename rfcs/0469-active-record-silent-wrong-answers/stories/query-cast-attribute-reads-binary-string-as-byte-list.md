---
title: "query-cast-attribute-reads-binary-string-as-byte-list"
status: in-progress
updated: 2026-12-29
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12013
claim: "2026-12-29T10:45:30Z"
assignee: "query-cast-attribute-reads-binary-string-as-byte-list"
blocked-by: null
closed-reason: null
---

## Context

`queryCastAttribute` in `packages/activerecord/lib/attribute-methods/query.ts` ports `!value.match?(/[^0-9]/)` as `!/[^0-9]/.test(String(value))`. For a binary String (`Uint8Array`), `String(value)` is the decimal byte list, not the text: `String(bytes("a"))` is `"97"`. A one-byte value therefore always takes the numeric arm, and `toI(bytes("a"))` is `0`, so the query method silently answers `false`.

Verified on 2026-12-28, calling it with `typeForAttribute` answering `false` (an attribute with no type): `"a"` answers `true` and `new TextEncoder().encode("a")` answers `false`.

Rails: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/query.rb`, `query_cast_attribute`, `if Numeric === value || !value.match?(/[^0-9]/)`. A binary `"a"` matches `/[^0-9]/`, is not in `FALSE_VALUES` and is not blank, so Rails answers `true`.

`ActiveModel::Type::Boolean::FALSE_VALUES` already finds a binary String once boolean-cast-of-a-binary-string-misses-false-values lands, so only the digit match needs the text. `packages/activemodel/lib/type/helpers/numeric.ts` (`isNonNumericString`) reads bytes with `strNew(value)` for the same kind of match.

## Acceptance criteria

- On an attribute with no type, the query method answers `true` for binary `"a"` and `"12"`, and `false` for binary `"0"`, `"f"`, `"off"`, `""` and `" "`, as it does for the same UTF-8 Strings.
- A trails test covers the above and fails on the current code.
