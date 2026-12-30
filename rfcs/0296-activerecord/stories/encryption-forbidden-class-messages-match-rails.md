---
title: "encryption-forbidden-class-messages-match-rails"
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
claim: "2026-12-30T05:17:21Z"
assignee: "encryption-forbidden-class-messages-match-rails"
blocked-by: null
closed-reason: null
---

## Context

`ActiveRecord::Encryption`'s type errors do not have Rails' messages:

- `Message#validatePayloadType` (`packages/activerecord/lib/encryption/message.ts:40`) raises
  "Payloads must be either nil or strings, not number". Rails raises "Only string payloads allowed"
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/message.rb:28`).
- `Properties.ALLOWED_VALUE_CLASSES` (`packages/activerecord/lib/encryption/properties.ts`) has no Symbol, and its rendered
  list says `Message` where Rails' says `ActiveRecord::Encryption::Message` (`encryption/properties.rb:17`).
- The classes in `packages/activerecord/lib/encryption/errors.ts` have no class path, so `rbModName` answers
  `ForbiddenClass` and not `ActiveRecord::Encryption::Errors::ForbiddenClass`, and an error raised without a message has the
  short name as its message.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] The payload error has Rails' message.
- [ ] `ALLOWED_VALUE_CLASSES` has Rails' members, and the rendered list matches Rails'.
- [ ] `rbModName` answers the full path for each encryption error class and for `Message`. The arm of `sameError` in `packages/msgpack/parity/compare.ts` that drops the namespace is deleted.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
