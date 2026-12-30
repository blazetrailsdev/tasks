---
title: "cache-entry-expires-at-unboxes-a-whole-float"
status: in-progress
updated: 2026-12-30
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:13Z"
assignee: "cache-entry-expires-at-unboxes-a-whole-float"
blocked-by: null
closed-reason: null
---

## Context

`Cache::Entry` (`packages/activesupport/lib/cache/entry.ts:39,55,59`) computes `expiresAt` with JS arithmetic, which turns a
boxed whole Float into a plain number. The packer writes a plain whole number as an Integer. Rails keeps a Float:
`@created_at = 0.0` and `expires_at&.to_f` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/entry.rb:28-29`).

    Entry.new(nil, expires_at: 0.0).pack     # Rails: [nil, 0.0]    trails: [nil, 0]

It shows when the expiry is a whole number of seconds, such as an explicit `expires_at`.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] `expiresAt` is a Float for a whole number of seconds, so `pack` writes a float 64.
- [ ] Its callers in the cache stores (`Coder` included) still get the arithmetic and comparisons they need.
- [ ] A test packs an entry with a whole `expires_at`.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
