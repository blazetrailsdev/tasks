---
title: "Duration#parts keeps zero parts: hold Rails' sparse hash and call reject!"
status: draft
updated: 2026-08-16
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Array#extract!` has converged: `extractBang` in `packages/activesupport/lib/core-ext/array/extract.ts` removes the elements from the receiver, and its baseline row is gone. One body is left.

`Duration#initialize` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb:225-229`) keeps the hash it was given, runs `@parts.reject! { |k, v| v.zero? } unless value == 0` on it, and freezes it. So `parts` holds only the parts that are set and not zero.

The port (`packages/activesupport/lib/duration.ts:129-147`) splits that into two fields. `parts` is a plain object that always has all seven keys, zeros included. The private `_partKeys` is the filtered list of the keys that count. Nothing is rejected, and the constructor carries `@missingRailsCall reject! — PERMANENT`. The visible difference is that `parts` shows zeros where Rails has no key.

## Converged shape

`parts` is a ruby-compat `Hash` with only the keys it was given. The constructor calls its `rejectBang` (`packages/ruby-compat/lib/hash.ts:1885`) under Rails' `value == 0` guard and then freezes it. `_partKeys` is deleted. A plain object would need an open-coded delete loop, because ruby-compat has no `rejectBang` for one.

These readers use the dense object or `_partKeys` and change with it:

- in `duration.ts`: `mergeParts` and its two callers (`:215`, `:226`), `transformValues` (`:285`), `encodeWith` (`:319`), `isEqualTo` (`:450`), the spread at `:497`, and `applyDurationToDate` and `applyDurationPreservingNs` (`:504-505`)
- `_parts()` in `duration.ts:481` and its callers
- `packages/activejob/lib/serializers/duration-serializer.ts:11`

Callers that pass the constructor a plain object, such as the ActiveJob deserializer, must pass a `Hash` too.

## Acceptance criteria

- [ ] The constructor has Rails' three steps, and `_partKeys` is gone.
- [ ] `parts` has no key for a zero part, unless the whole duration is zero. A test shows it, and fails before the change.
- [ ] Every reader above reads the new `parts`.
- [ ] The `@missingRailsCall reject!` receipt is deleted and `pnpm parity:api:calls` is clean.
- [ ] The `duration` tests and ActiveJob's argument-serialization tests pass with no change to a Rails-named test.
