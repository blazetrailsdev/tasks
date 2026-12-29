---
title: "MemoryStore and Cache::Entry dump through ruby-compat Marshal"
status: draft
updated: 2026-12-29
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12000 (RFC 0466). `MemoryStore` and `Cache::Entry` copy
and compress a value with a JSON stand-in for Ruby's `Marshal`:
`packages/activesupport/lib/cache/marshal-coder.ts`, called from
`cache/memory-store.ts:254,264` and `cache/entry.ts:83,100,127,132,151`. It has a
tag for each type it knows (trails#12000 added Symbol, `Hash` and
`HashWithIndifferentAccess`), so any other object, such as a `Map`, a `Set` or an
instance of an application class, reads back as `{}` or a plain object.

Rails calls `Marshal.dump` and `Marshal.load`
(`activesupport/lib/active_support/cache/memory_store.rb:62,68`;
`activesupport/lib/active_support/cache/entry.rb:68,85,90,111,128`).

Converged shape: those calls are ruby-compat's `Marshal.dump` / `Marshal.load`,
and `marshal-coder.ts` is deleted. Two gaps block a direct swap, both seen by
running it: a plain object loads back as a ruby-compat `Hash`, and a JS `Date` or
`Temporal.Instant` raises "no \_dump_data is defined for class Time".

## Acceptance criteria

- `MemoryStore` and `Cache::Entry` dump and load through ruby-compat `Marshal`.
- A plain object, `Date`, `Temporal.Instant`, `Uint8Array`, `bigint`, Symbol,
  `Hash` and `HashWithIndifferentAccess` each read back as the same type.
- An instance of an application class reads back as an instance of that class.
- `marshal-coder.ts` is deleted, with its use in `messages/metadata.ts:36`.
