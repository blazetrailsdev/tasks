---
title: "message-verifier-and-encryptor-inherit-codec-marshal-default"
status: draft
updated: 2026-12-01
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# message-verifier-and-encryptor-inherit-codec-marshal-default

## Context

`packages/activesupport/lib/message-verifier.ts:44` and `message-encryptor.ts:52`
override `static defaultSerializer = "json"`. Rails has no such override: both
inherit `Codec.default_serializer`, `:marshal`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/messages/codec.rb:12`),
which the railtie reassigns from `config.active_support.message_serializer`
(`activesupport/lib/active_support/railtie.rb:151`). The subclass override also
shadows trailties' `Codec.defaultSerializer =` (`packages/trailties/lib/trailties/active-support.ts:211`).

Deleting both overrides was tried on trails#10981. It turns `rotating signed cookies digest`
(`actionpack/test/dispatch/cookies_test.rb:1059`) green, and the activesupport message suites
pass once their `@data` is a ruby-compat `Hash`. But every caller that passes no serializer
now goes through `Marshal`, and `Marshal.load` answers a ruby-compat `Hash` (a `Map`) where
those callers read a plain object. These went red:

- globalid: `verifier.test.ts`, `signed-global-id*.test.ts`, `global-locator.test.ts`,
  `global-identification.trails.test.ts`, `fixture-set.trails.test.ts`. Rails' helper passes
  `serializer: JSON` (`vendor/globalid/v1.3.0/test/helper.rb:18-20`); the trails tests build
  verifiers without it.
- activestorage `variation.trails.test.ts`: `ActiveStorage.verifier` is the default verifier
  (`activestorage/test/test_helper.rb:22`), and `Variation.decode` reads a `Map`.
- activerecord `token-for.trails.test.ts`, and trailties `application.test.ts`
  ("Application key/message/credentials wiring").

## Acceptance criteria

- `MessageVerifier` and `MessageEncryptor` have no `defaultSerializer` override and inherit `"marshal"` from `Codec`.
- The trails-only test "subclasses default to the json serializer" (`messages/codec.trails.test.ts`) is deleted.
- globalid tests pass `serializer: JSON` where Rails' helper does.
- `Variation` and `token_for` read a Marshal-loaded Hash correctly, or their verifiers are configured as Rails configures them.
- `it("rotating signed cookies digest")` in `packages/actionpack/test/action-dispatch/dispatch/cookies.test.ts` runs green with its Rails body.
