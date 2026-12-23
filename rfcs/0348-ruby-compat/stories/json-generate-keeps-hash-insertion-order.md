---
title: "json-generate-keeps-hash-insertion-order"
status: in-progress
updated: 2026-12-23
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11761
claim: "2026-12-23T14:52:43Z"
assignee: "json-generate-keeps-hash-insertion-order"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/hash.ts` `Hash#toJSON` and `packages/hashie/lib/hash.ts`
`toJSON` build a plain object, and `generateJson`
(`packages/ruby-compat/lib/json.ts`) then serializes that object. A JS object
lists integer-like keys first, in numeric order, so a Hash holding `"1"`, `"a"`
and `"0"` is written as `{"0":…,"1":…,"a":…}`. Ruby's `JSON.generate` writes a
Hash in insertion order (`generate_json_object`,
`vendor/ruby/v3.3.11/ext/json/generator/generator.c`).

Found while porting `vendor/snaky_hash/v2.0.9/spec/snaky_hash/snake_spec.rb`
("can dump"): `packages/oauth2/test/snaky-hash/snake.test.ts` expects the JS
order instead of the string in the spec.

## Acceptance criteria

- [ ] `JSON.generate` / `JSON.dump` of a ruby-compat `Hash` or a hashie `Mash` writes its keys in insertion order, integer-like keys included.
- [ ] `packages/oauth2/test/snaky-hash/snake.test.ts` "can dump" expects the string in the spec.
- [ ] A trails test in ruby-compat fails on the present code.
