---
title: "hwia-packs-integer-like-keys-out-of-order"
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
claim: "2026-12-30T05:17:11Z"
assignee: "hwia-packs-integer-like-keys-out-of-order"
blocked-by: null
closed-reason: null
---

## Context

`Extensions.writeHashWithIndifferentAccess` (`packages/activesupport/lib/message-pack/extensions.ts`) packs `hwia.toH()`,
a plain object, and a JS object enumerates integer-like keys first. The `HashWithIndifferentAccess` itself keeps
insertion order. Rails packs `hwia.to_h`, an ordered Hash
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/message_pack/extensions.rb:243-245`).

    spec:   HashWithIndifferentAccess { "" => nil, "1" => nil }
    gem:    c7 06 11 82 a0 c0 a1 31 c0
    trails: c7 06 11 82 a1 31 c0 a0 c0   (first difference at byte 4)

The load side has the same loss: the unpacker reads a map of String keys as a plain object
(`packages/msgpack/CLAUDE.md`, "The unpacker is its own read loop", ruled 2026-11-16), so
`readHashWithIndifferentAccess` gets the keys already moved.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] Packing a `HashWithIndifferentAccess` writes its pairs in insertion order, integer-like keys included.
- [ ] The story records whether the load side can keep the order under the 2026-11-16 ruling. If it cannot, the load half stays a `PERMANENT` boundary.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
