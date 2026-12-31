---
title: "msgpack: Buffer keeps the C's chunk pointers and its small write functions"
status: draft
updated: 2026-12-31
rfc: "0327-msgpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The gem's chunk is a struct of `first`, `last`, `mem` and `mapped_string`
(`vendor/msgpack/v1.8.0/ext/msgpack/buffer.h:75-86`). Its small writes store through `tail.last`
(`msgpack_buffer_write_1`, `_write_2`, `_write_byte_and_data`, `buffer.h:173-196`), and
`_msgpack_buffer_consumed` (`buffer.h:286`) only moves `read_buffer`.

`packages/msgpack/lib/buffer.ts:65` keeps `chunks: Uint8Array[]` instead. So each append builds two views
(`appendImpl`, `buffer.ts:440-448`), each consumed length builds a `subarray` (`consumed`, `buffer.ts:606-613`),
and the Packer builds an array and a `DataView` per float (`packer.ts:343-347`) in place of
`write_byte_and_data`.

`@blazetrails/cbor` had the same shape and was converged in trails#12099: `packages/cbor/lib/buffer.ts` has the
`{ mem, first, last, mappedString }` chunk and the three write functions. That change, together with a short-ASCII
text path, made a 1,000-record payload about 5x faster to decode and 7x to encode. The gain in msgpack has not
been measured. msgpack's C differs from cbor's (the rmem flag, the shared frozen string), so port
`vendor/msgpack`, do not copy the cbor file.

Related: `msgpack-packer-write-value-ports-packer-c` (`packer.h` writers) and
`msgpack-buffer-negative-count-drops-bytes` (same file).

## Acceptance criteria

- [ ] `Buffer`'s chunks carry `mem`, `first`, `last` and the mapped-string state as `msgpack_buffer_chunk_t` does, and reading or appending a few bytes makes no new view.
- [ ] `msgpack_buffer_write_1`, `_write_2` and `_write_byte_and_data` are ported under their names and used by the Packer where the C uses them.
- [ ] A comparison of the old and new builds on random input, whole, split and through an IO, shows no difference.
- [ ] The PR states encode and decode times before and after, measured on built output and not under vitest.
