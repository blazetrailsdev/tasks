---
title: "encryption-message-header-keys-are-symbols"
status: in-progress
updated: 2026-12-30
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:18Z"
assignee: "encryption-message-header-keys-are-symbols"
blocked-by: null
closed-reason: null
---

## Context

Rails keeps the keys of an encryption message's headers as Symbols: `Properties#add` calls `key.to_sym`, and each accessor
reads `self[key.to_sym]` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/properties.rb:33-39,62-65`).
`MessagePackMessageSerializer` therefore packs each key as ext type 0. trails keeps Strings
(`packages/activerecord/lib/encryption/properties.ts`) and packs a str.

    spec:   message, payload nil, headers { iv: nil }
    gem:    cc 80 82 a1 70 c0 a1 68 81 d5 00 69 76 c0
    trails: cc 80 82 a1 70 c0 a1 68 81 a2 69 76 c0      (first difference at byte 9)

The load side is worse. trails unpacks a Ruby-written key as `":iv"`, and `headers.iv` looks up `"iv"`:

    new MessagePackMessageSerializer().load(bytesFromRuby).headers.iv    // undefined

So trails cannot decrypt a column that a Rails app wrote with `MessagePackMessageSerializer`: the IV, auth tag and
encrypted key are all missing. Rails has the mirror problem with a trails-written row, since `parse_properties` assigns the
String key as it is and `iv` reads `:iv`. RFC 0466 changes an unpacked Symbol to a JS symbol, which alone does not fix the
lookup. Related: `msgpack-tells-a-symbol-from-colon-text`.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] A message packs its header keys as ext type 0, byte for byte as Rails does.
- [ ] A message whose bytes Rails wrote loads with `iv`, `authTag`, `encryptedDataKey`, `encryptedDataKeyId`, `compressed` and `encoding` readable.
- [ ] A row that trails wrote before this change (str keys) still loads, or the PR body says how to migrate it.
- [ ] A test decrypts a Rails-written payload end to end.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
