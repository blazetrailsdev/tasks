---
title: "ordered-hash-from-raises-argument-error-for-pair-size"
status: draft
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["activesupport"]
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

`OrderedHash.from` (`packages/activesupport/lib/ordered-hash.ts`) raises a bare `Error` "Each element must be a [key, value] pair" for any pair whose length is not 2. Ruby's `Hash[]` (`vendor/ruby/v3.3.11/hash.c:1880-1889`, `rb_hash_s_create`), which `ActiveSupport::OrderedHash[]` inherits, accepts a 1-element pair with a `nil` value and raises `ArgumentError` "invalid number of elements (%ld for 1..2)" for other sizes. The non-array arm already raises Ruby's `ArgumentError` since trails#11417.

`packages/activesupport/test/ordered-hash.test.ts` "alternate initialization raises exception on odd length args" passes `[["a", 1], ["b"]]`, which Ruby accepts. Rails passes five flat arguments and asserts `ArgumentError` (`vendor/rails/v8.1.4.1/activesupport/test/ordered_hash_test.rb`).

## Acceptance criteria

- A 1-element pair stores `null`; a pair of 0 or more than 2 elements raises `ArgumentError` with Ruby's message.
- The test above asserts `ArgumentError` on input Ruby rejects, as Rails' does.
