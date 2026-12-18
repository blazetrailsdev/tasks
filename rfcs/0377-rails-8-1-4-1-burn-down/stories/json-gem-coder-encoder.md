---
title: "json-gem-coder-encoder"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11547
claim: "2026-12-18T14:31:21Z"
assignee: "json-gem-coder-encoder"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1's default JSON encoder is `ActiveSupport::JSON::Encoding::JSONGemCoderEncoder`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb:148-215`, selected at
`:259-264`) whenever the json gem defines `JSON::Coder` (>= 2.15.2). trails still uses
`JSONGemEncoder`, which is the `defined?` else arm, because `@blazetrails/ruby-compat/json` ports neither
`JSON::Coder` nor `JSON::Fragment`. As a result, these are unported:

- `JSONGemCoderEncoder`, including its `CODER` block, `JSON_NATIVE_TYPES` and the `SystemStackError` after
  five `as_json` hops
- the `JSON::Fragment` arm of `JSONGemEncoder#jsonify` (`encoding.rb:134-138`)
- `OldJSONEncodingTest` (`vendor/rails/v8.1.4.1/activesupport/test/json/encoding_test.rb:606-617`), which
  reruns every `TestJSONEncoding` case under `JSONGemEncoder`
- `TestJSONEncoding > hash with object keys that have complex as json` (`encoding_test.rb:118-143`), parked
  as `it.skip` in `packages/activesupport/test/json/encoding.test.ts` by trails#11450

## Acceptance criteria

- [ ] ruby-compat ports `JSON::Coder` (`dump` with the key/value block) and `JSON::Fragment`, each citing
      the json gem source.
- [ ] `JSONGemCoderEncoder` is ported in `packages/activesupport/lib/json/encoding.ts` and becomes the
      default `json_encoder`, as in `encoding.rb:259-264`.
- [ ] `jsonify` gains the `JSON::Fragment` arm.
- [ ] `OldJSONEncodingTest` is ported, and the parked "hash with object keys that have complex as json"
      test runs.
