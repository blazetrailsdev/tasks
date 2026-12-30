---
title: "unserializable-object-error-names-and-inspects-as-rails"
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
claim: "2026-12-30T05:17:16Z"
assignee: "unserializable-object-error-names-and-inspects-as-rails"
blocked-by: null
closed-reason: null
---

## Context

`Extensions.raiseUnserializable` (`packages/activesupport/lib/message-pack/extensions.ts`) builds its message from the
constructor's bare `name` and `String(object)`. Rails uses `object.class` and `object.inspect`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/message_pack/extensions.rb:267-269`).

    gem:    Unsupported type MessagePack::ExtensionValue for object #<struct MessagePack::ExtensionValue type=1, payload="">
    trails: Unsupported type ExtensionValue for object [object Object]

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] The message has the class's full path (`rbModName`) and the object's `inspect` (`rbInspect`).
- [ ] A test asserts the exact message for a namespaced class and for a Struct.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
