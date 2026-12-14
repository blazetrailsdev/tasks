---
title: "Thor's script fixture calls Hash#include? in place of Map#has"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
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

`MyScript#baz` (`vendor/thor/v1.3.2/spec/fixtures/script.thor:66-68`) is
`raise if thing.nil? && !options.include?(:all)`. `options` is a
`Thor::CoreExt::HashWithIndifferentAccess`, which overrides `key?`
(`vendor/thor/v1.3.2/lib/thor/core_ext/hash_with_indifferent_access.rb`) but not `include?`.
`Hash#include?` is its own C binding to `rb_hash_has_key` (`vendor/ruby/v3.3.11/hash.c`) and does
not dispatch to the override, so it looks the key up unconverted.

trails' `Hash` (`packages/ruby-compat/lib/hash.ts:929`) has no `isInclude`, and the fixture
(`packages/trailties/lib/thor/test-helpers/fixtures/script.ts`, `MyScript#baz`) spells the call
`this.options.has("all")`, a `Map` method with no Ruby name.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `Hash#isInclude` is ported (`packages/ruby-compat/lib/hash.ts:1285`).
- The script fixture is ported, and `MyScript#baz` still calls `this.options.has("all")` (`packages/thor/test/fixtures/script.ts:151`).

## Acceptance criteria

- [ ] `MyScript#baz` calls `this.options.isInclude("all")`.
- [ ] The tests that run the fixture pass.
