---
title: "NodeSet#first/#last answer nil on a miss"
status: in-progress
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 7
pr: trails#11058
claim: "2026-12-03T17:11:43Z"
assignee: "loofah-text-behavior-text-accessor-and-newline-scrubber"
blocked-by: null
closed-reason: null
---

## Context

`NodeSet#first` / `#last` (`packages/nokogiri/lib/xml/node-set.ts`) answer `undefined` on an empty set; Ruby answers `nil` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node_set.rb:31-43`, `self[0]` / `self[-1]`). So `attr`'s getter `first&.attribute(key)` (`:207`) answers `undefined`, and the ported "#attribute with no args on empty set" (`test_node_set.rb:154-157`, `assert_nil`) asserts `toBeUndefined`.

## Acceptance criteria

- [ ] `first()` / `last()` (and `at(n)`'s index arm) answer `null` on a miss; `first(n)` arm ported (`:31-37`).
- [ ] The empty-set test asserts `toBeNull()`; callers updated.
