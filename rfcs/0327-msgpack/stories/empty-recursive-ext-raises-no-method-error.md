---
title: "An empty payload for a recursive ext type raises NoMethodError"
status: in-progress
updated: 2026-12-30
rfc: "0327-msgpack"
cluster: null
packages: ["msgpack", "activesupport"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:08Z"
assignee: "empty-recursive-ext-raises-no-method-error"
blocked-by: null
closed-reason: null
---

## Context

A recursive ext type with an empty payload (`C7 00 <type>`) reaches the unpacker
proc as an empty String in the msgpack 1.8.0 gem, not as an Unpacker
(`vendor/msgpack/v1.8.0/ext/msgpack/unpacker.c`, `read_raw_body_begin`). The
ActiveSupport proc then calls `read` on it, and Ruby raises
`NoMethodError: undefined method 'read' for an instance of String`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/message_pack/extensions.rb`).

trails takes the same path, but the call is on a JS value with no `read`, so it
raises a JS `TypeError`. The error class and message differ from Rails'. The rule
in `docs/porting/dispatch.md` about `TypeError` for `NoMethodError` covers only
its Proxy rows, so it does not settle this case.

Found by the msgpack parity rig (RFC 0195, trails#11972), for example `C7007F`
on the unregistered-type fallback factory.

## Acceptance criteria

- [ ] Loading `C7007F` through the fallback factory, and `C70003` through the
      `Extensions.install` factory, raises `NoMethodError` with Ruby's message, or
      the operator rules that a JS `TypeError` stands here.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` with this story's id
      is deleted, or its receipt cites that ruling.
