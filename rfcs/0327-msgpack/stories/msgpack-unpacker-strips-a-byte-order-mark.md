---
title: "msgpack-unpacker-strips-a-byte-order-mark"
status: in-progress
updated: 2026-12-30
rfc: "0327-msgpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:05Z"
assignee: "msgpack-unpacker-strips-a-byte-order-mark"
blocked-by: null
closed-reason: null
---

## Context

`packages/msgpack/lib/unpacker.ts:61` decodes every str, map key and Symbol name with `new TextDecoder("utf-8")`,
which drops a leading U+FEFF. The C extension makes the String from the raw bytes
(`vendor/msgpack/v1.8.0/ext/msgpack/buffer.h:416`, `msgpack_buffer_read_top_as_string`).
`packages/msgpack/lib/symbol.ts:11` (`fromMsgpackExt`) has the same decoder.

    spec:   {"t":"str","enc":"UTF-8","bytes":"EFBBBF"}   packed: a3 ef bb bf
    gem:    "\uFEFF" (3 bytes)
    trails: "" (0 bytes), which re-packs as a0

`ruby-compat-decoders-strip-a-byte-order-mark` is the same bug in ruby-compat.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] The unpacker's and `symbol.ts`'s decoders keep a leading U+FEFF (`ignoreBOM: true`).
- [ ] A test unpacks and re-packs a str, a map key and a Symbol that start with U+FEFF.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
