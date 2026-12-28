---
title: "Thor's script fixture calls Hash#include? in place of Map#has"
status: draft
updated: 2026-12-07
rfc: "0354-thor"
cluster: null
packages: ["thor"]
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`MyScript#baz` (`vendor/thor/v1.5.0/spec/fixtures/script.thor:66-68`) is
`raise if thing.nil? && !options.include?(:all)`. `Hash#include?` is
`rb_hash_has_key` (`vendor/ruby/v3.3.11/hash.c`), which does not dispatch to the
`key?` that `Thor::CoreExt::HashWithIndifferentAccess` overrides.

ruby-compat's `Hash#isInclude` is ported, but the ported fixture still calls
`this.options.has("all")` (`packages/thor/test/fixtures/script.ts:151`), a `Map`
method with no Ruby name. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `MyScript#baz` calls `this.options.isInclude("all")`.
- [ ] The tests that run the fixture pass.
