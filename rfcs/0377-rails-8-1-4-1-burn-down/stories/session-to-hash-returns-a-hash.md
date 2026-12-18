---
title: "session-to-hash-returns-a-hash"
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

# Request::Session#to_hash returns a Hash

## Context

Rails' `ActionDispatch::Request::Session#to_hash`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/request/session.rb`) returns a
Hash. trails' `Session#toHash` (`packages/actionpack/lib/action-dispatch/request/session.ts:222`)
returns a plain object, so `CookieStore#writeSession`
(`packages/actionpack/lib/action-dispatch/middleware/session/cookie-store.ts`) copies the
session data into a ruby-compat `Hash` (`@inventedArm CONVERGEABLE session-to-hash-returns-a-hash`)
to make its `Marshal.dump` byte-identical to MRI's (no `@__trails_object` ivar).

## Acceptance criteria

- [ ] `Session#toHash` returns a ruby-compat `Hash`; `Rack::Session::Abstract::Persisted#commitSession`
      and `Session#each` read it through the Hash API.
- [ ] `CookieStore#writeSession` is Rails' two lines again and the `@inventedArm` is gone.
- [ ] `close raises when data overflows` still asserts 5626 bytes.
