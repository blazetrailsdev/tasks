---
title: "Message payloads marshal without the @__trails_object marker"
status: draft
updated: 2026-12-14
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["activesupport", "ruby-compat", "actionpack"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `MarshalWithFallback.dump` is `Marshal.dump(object)` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/messages/serializer_with_fallback.rb`). Since trails#11417, `packages/activesupport/lib/messages/serializer-with-fallback.ts` calls `Marshal.dump(object, -1, true)`: the third argument (`markPlainObjects`, `packages/ruby-compat/lib/marshal.ts`) writes an `@__trails_object` ivar on each plain-object Hash, so `Marshal.load` answers a plain object and not a ruby-compat `Hash`. Ruby never writes that ivar.

The marker adds 21 bytes to a one-hash payload. `packages/actionpack/test/action-dispatch/dispatch/session/cookie-store.test.ts` "close raises when data overflows" therefore asserts 5640 where Rails asserts 5626 (`vendor/rails/v8.1.4.1/actionpack/test/dispatch/session/cookie_store_test.rb:192`). Without the marker the test read 5612, so a second difference of 14 bytes is also unexplained.

Other callers pass the same argument: `activesupport/lib/cache/serializer-with-fallback.ts:110,115,146`, `actionpack/lib/action-dispatch/http/rack-cache.ts:47`, `dalli/lib/protocol/value-serializer.ts:18` and `rack-cache/lib/meta-store.ts:237,297`. Dropping the argument alone makes callers that expect a plain object receive a `Hash`.

## Acceptance criteria

- `MarshalWithFallback.dump` calls `Marshal.dump(object)` as Rails does, its `@missingRailsArgs dump` receipt is deleted, and the payload bytes for a plain hash match Ruby's.
- Callers of a verified or decrypted message and of a cookie or session value still read the hash correctly.
- "close raises when data overflows" asserts Rails' 5626, with the remaining 14 bytes explained and converged.
