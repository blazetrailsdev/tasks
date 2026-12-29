---
title: "deepMerge merges a ruby-compat Hash receiver"
status: draft
updated: 2026-12-29
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12000 (RFC 0466). `deepMergeBang`
(`packages/activesupport/lib/hash-utils.ts:39-75`) writes `target[key]`, so it
loses data when the receiver, or a nested receiver value, is a ruby-compat
`Hash`:

- `deepMerge(h1, h2)` with two Hashes drops all of `h1` (`{ ...target }`).
- `deepMerge({ a: h1 }, h2)`, where `h1` is `{ x: 1 }` and `h2` is
  `{ a: { y: 2 } }` with Symbol keys, answers only `y`.

Rails merges both: `deep_merge` is `dup.deep_merge!(other)`, and `deep_merge!` is
`merge!(other)` with a block that recurses when
`this_val.is_a?(DeepMergeable) && this_val.deep_merge?(other_val)`
(`activesupport/lib/active_support/deep_mergeable.rb:29-46`).

Converged shape: `deepMerge` dups the receiver (`rbObjDup` for a `Hash`), and
`deepMergeBang` is ruby-compat's `update` with that conflict block, which already
dispatches on a `Hash` receiver and stores a Symbol key by its name in a plain
object.

## Acceptance criteria

- `deepMerge` and `deepMergeBang` with a `Hash` receiver merge its entries, keep
  its Symbol keys, and answer a `Hash`.
- A nested receiver value that is a `Hash` is merged, not replaced.
- `deepMerge` does not change its receiver.
- A test for each fails before the change.
