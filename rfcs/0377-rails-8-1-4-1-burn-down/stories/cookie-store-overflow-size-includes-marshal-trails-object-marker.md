---
title: "cookie-store-overflow-size-includes-marshal-trails-object-marker"
status: blocked
updated: 2026-12-16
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
blocked-by: "operator decision: MarshalWithFallback.dump without markPlainObjects (Rails' bare Marshal.dump) makes every marshal-serialized plain object load as a ruby-compat Hash (reds message-verifier 'simple round tripping', message-encryptor 'signed round tripping'/'aead mode encryption'); the alternative, converting cookie session data to a Hash at write, is an arm Rails lacks. Needs a ruling on which side gives."
closed-reason: null
---

## Context

`CookieStoreTest > close raises when data overflows`
(`vendor/rails/v8.1.4.1/actionpack/test/dispatch/session/cookie_store_test.rb:186-194`)
asserts `"_myapp_session cookie overflowed with size 5626 bytes"`. The trails
twin (`packages/actionpack/test/action-dispatch/dispatch/session/cookie-store.test.ts`,
"close raises when data overflows") gets 5654: the encrypted session
plaintext is 4197 bytes where Rails' is 4176.

The 21 bytes are ruby-compat `Marshal.dump`'s plain-object marker: the session
hash `{session_id, foo}` dumps as `I{...}` followed by the ivar
`:@__trails_object T`, which MRI never writes for a Hash
(`ruby -e 'p Marshal.dump({"session_id"=>"0"*32,"foo"=>"bye!"*1024}).bytesize'`
is 4176; ruby-compat's dump of the same JS object adds the ivar). The cookie
store serializes with `Marshal` (`cookie-store.test.ts` `serializer: Marshal`).

`check_for_overflow!` itself is converged (`middleware/cookies.rb:627-632`,
`packages/actionpack/lib/action-dispatch/middleware/cookies.ts` `checkForOverflowBang`).

The test's `rails.tests.json` row stays ledgered against this story so the
assertion-value ratchet does not red on the pre-existing difference
(surfaced by `rails-8-1-4-1-actiondispatch-middleware`).

## Operator ruling (2026-12-18)

The session is a ruby-compat `Hash`, as Rails' session data is a Hash.
`Marshal.dump` already writes no `@__trails_object` marker for a `Map`
(`packages/ruby-compat/lib/marshal.ts`, the `markPlainObjects` checks skip
`obj instanceof Map`), so a `Hash` session dumps byte-for-byte as MRI's does.
Do not drop the marker globally: that makes every Marshal-serialized plain
object load back as a `Hash` and reds the message-verifier and
message-encryptor round-trip tests.

## Acceptance criteria

- [ ] The cookie store's session data is a ruby-compat `Hash` when it is
      serialized, so its Marshal dump is byte-identical to MRI's (no
      `@__trails_object` ivar).
- [ ] `MarshalWithFallback.dump` keeps `markPlainObjects`; the message-verifier
      and message-encryptor round-trip tests stay green.
- [ ] `close raises when data overflows` asserts 5626 bytes, as Rails does.
- [ ] The `dispatch/session/cookie_store_test.rb` row is gone from
      `vendor/rails/bump-ledger/rails.tests.json`.
