---
title: "ruby-compat: Hash#default returns nil, not undefined"
status: draft
updated: 2026-12-17
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/hash.ts:1445` `Hash#default` returns `this.#default`, which is `undefined` when no default was set, and `undefined` for a default proc called with no key. Ruby's `rb_hash_default` (`vendor/ruby/v3.3.11/hash.c`, `Hash#default`) returns `nil` (`ifnone` initialised to `Qnil`). Surfaced by trails#11538 (`mash_spec.rb:638` `expect(initial.default).to be_nil` needed `toBeNil` rather than `toBeNull`).

## Acceptance criteria

- [ ] `new Hash().default()` and `default()` on a Hash with a default proc and no key argument return `null`, matching `rb_hash_default`.
- [ ] Callers that compare against `undefined` are converged; `packages/hashie/test/mash.test.ts` "accepts a default block" can assert `toBeNull()`.
