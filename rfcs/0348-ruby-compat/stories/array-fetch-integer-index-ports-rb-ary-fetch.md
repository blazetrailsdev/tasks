---
title: "array-fetch-integer-index-ports-rb-ary-fetch"
status: draft
updated: 2026-12-16
rfc: "0348-ruby-compat"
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

ruby-compat `fetch` (`packages/ruby-compat/lib/hash.ts`) with an Array receiver and an Integer index falls through to the Hash path. `fetch(["a"], -1)` and `fetch(["a"], 5)` both raise `KeyError`. Ruby's `Array#fetch` (`vendor/ruby/v3.3.11/array.c:1962-1975`, `rb_ary_fetch`) counts a negative index from the end, so `["a"].fetch(-1)` is `"a"`, and raises `IndexError` ("index 5 outside of array bounds: -1...1") for an index out of range, unless a default or block is given. Found in the review of trails#11484, which added the `TypeError` arm for a non-Integer index.

## Acceptance criteria

- [ ] `fetch` on an Array receiver ports `rb_ary_fetch`: a negative index counts from the end, an out-of-range index answers the default, or yields to the block, or raises `IndexError` with MRI's message.
- [ ] `packages/ruby-compat/test/hash.trails.test.ts` covers the in-range negative index, the out-of-range index with and without a default, and the block form.
