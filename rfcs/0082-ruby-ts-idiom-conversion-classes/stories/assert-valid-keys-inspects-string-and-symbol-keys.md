---
title: "assert-valid-keys-inspects-string-and-symbol-keys"
status: draft
updated: 2026-09-16
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`assertValidKeys` (`packages/activesupport/lib/hash-utils.ts`, port of
`Hash#assert_valid_keys`, `vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/hash/keys.rb:48-55`)
formats every key with an identifier regex as a Symbol (`:name`), where Rails
uses `k.inspect` / `valid_keys.map(&:inspect)`. Rails distinguishes a String
key (`"model_class"`) from a Symbol key (`:if`) in the message.

Most trails callers pass option names that are Symbols in Rails but plain JS
keys in trails (`packages/activemodel/lib/callbacks.ts:108`, `packages/activerecord/lib/aggregations.ts:32`,
schema-statements, association builder), and their tests assert the `:name`
form. At least one caller passes Rails String keys:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/fixture_set/file.rb:67`
(`assert_valid_keys(%w(model_class ignore))`), ported at
`packages/activerecord/lib/fixture-set/file.ts:108`, whose message should read
`Unknown key: "x". Valid keys are: "model_class", "ignore"`.

Surfaced in review of trails#7840.

## Acceptance criteria

- A caller whose Rails keys are Strings can say so, and its message prints both lists as Ruby inspects Strings. `fixture-set/file.ts` does this, and a test pins `Unknown key: "x". Valid keys are: "model_class", "ignore"`.
- Every other caller keeps its bare camelCase option keys (CLAUDE.md, "`symbolize_keys` on an option hash") and Rails' `:name` message. No caller switches to `":name"` keys.
- Existing "Unknown key" assertions across activemodel/activerecord/actionview still match Rails' messages.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. Still as described: `assertValidKeys` prints `:key` for every key. The criteria were rewritten because they asked for `":name"` option keys, which CLAUDE.md now rules out.
