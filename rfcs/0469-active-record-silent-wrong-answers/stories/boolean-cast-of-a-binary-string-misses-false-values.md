---
title: "Type::Boolean matches a binary String against FALSE_VALUES"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activemodel"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11976
claim: "2026-12-28T13:38:58Z"
assignee: "boolean-cast-of-a-binary-string-misses-false-values"
blocked-by: null
closed-reason: null
---

## Context

`Type::Boolean#cast_value` answers `true` for a binary String (`Uint8Array`) holding a false value. `packages/activemodel/lib/type/boolean.ts` (`castValue`) compares `value === ""` and calls `BooleanType.FALSE_VALUES.has(value)`, a JS `Set` lookup by identity, so bytes never match. Verified on 2026-12-14 after trails#11420: `new BooleanType().cast(new TextEncoder().encode("f"))` is `true`.

Rails: `vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/boolean.rb:15-24` (`FALSE_VALUES`, a `Set`) and its `cast_value`, `value == "" ? nil : !FALSE_VALUES.include?(value)`. Ruby compares ASCII-only Strings across encodings: `Set["f"].include?("f".b)` is `true`, so Rails answers `false`, and `"".b == ""` answers `nil`.

This gives a wrong answer silently, unlike the Decimal and Integer cases.

## Acceptance criteria

- `cast` and `deserialize` of binary `"f"`, `"0"`, `"false"` and `"off"` answer `false`, of binary `""` answer `null`, and of any other bytes answer `true`.
- `castValue` keeps Rails' two-arm shape: String equality, then `FALSE_VALUES` membership by Ruby `eql?` / `==`.
- A trails test covers the above and fails on the current code.
