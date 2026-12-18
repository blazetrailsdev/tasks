---
title: "flash-session-value-dumps-as-a-hash"
status: closed
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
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
closed-reason: "FALSIFIED: byte-identical MRI Marshal output is out of scope by operator ruling (2026-12-18); the @__trails_object size difference is accepted"
---

# Cookie-store nested session values dump as MRI Hashes

## Context

`CookieStore#writeSession` (`packages/actionpack/lib/action-dispatch/middleware/session/cookie-store.ts`)
hands the session's top level to `Marshal.dump` as a ruby-compat `Hash`, but nested plain
objects still carry `@__trails_object` (`MarshalWithFallback.dump` keeps `markPlainObjects`,
`packages/activesupport/lib/messages/serializer-with-fallback.ts`). Every flash session hits it:
`session["flash"] = {discard, flashes}` (`packages/actionpack/lib/action-dispatch/middleware/flash.ts`),
where Rails' `FlashHash#to_session_value` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/flash.rb`)
returns a Hash. The operator ruling of 2026-12-18 forbids dropping the marker globally.

## Acceptance criteria

- [ ] `FlashHash#toSessionValue` returns a ruby-compat `Hash` (its `flashes` too), so a flash
      session's Marshal dump is byte-identical to MRI's.
- [ ] `markPlainObjects` is kept; message-verifier/encryptor round-trip tests stay green.
