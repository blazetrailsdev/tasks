---
title: "msgpack-map-loses-encoded-order-at-first-non-string-key"
status: draft
updated: 2026-12-31
rfc: "0327-msgpack"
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

`rbHashAset` (`packages/msgpack/lib/unpacker.ts:91`) builds a map as a plain object and
turns it into a `Hash` at the first key that is not a String, through `Object.entries`.
A JS object lists integer-like keys first, so the pairs read before that key lose their
encoded order: `83 a1 62 01 a1 31 02 03 04` (`"b"`, `"1"`, `3`) unpacks to a `Hash` ordered
`"1"`, `"b"`, `3`. The gem calls `rb_hash_aset` as each pair arrives
(`vendor/msgpack/v1.8.0/ext/msgpack/unpacker.c:833-835`), so its order is `"b"`, `"1"`, `3`.

`packages/cbor/lib/unpacker.ts` had the same bug, found in review of trails#12099. Its
fix keeps the pairs until the map is complete and then picks the container
(`hashFromPairs`).

## Acceptance criteria

- `83 a1 62 01 a1 31 02 03 04` unpacks to a `Hash` whose keys are `"b"`, `"1"`, `3`, in that order, with a test that fails on main.
- A map whose keys are all Strings still unpacks to a plain object.
