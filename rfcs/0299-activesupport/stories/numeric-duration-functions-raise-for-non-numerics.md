---
title: "seconds() and its siblings raise NoMethodError for a non-Numeric receiver"
status: draft
updated: 2026-12-22
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Numeric#seconds` and its siblings (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/numeric/time.rb:13`)
exist only on `Numeric`, so `nil.seconds`, `true.seconds` and `"9".seconds` raise `NoMethodError`. The trails port is a
set of free functions (`packages/activesupport/lib/duration.ts:573-593`) that pass any value to `Duration.seconds` and
friends. Measured: `seconds(null).ago()` and `seconds(false).ago()` answer the current time, `seconds(true).ago()` one
second ago.

That made devise-security's `deleteAllExpired()` delete every expired user when `deleteExpiredAfter` was null
(trails#11715). That PR added guards at three call sites: `expiredFor` in
`packages/devise-security/lib/models/expirable.ts`, and the `withExpiredPassword` / `withoutExpiredPassword` scopes in
`models/password-expirable.ts`. The same coercion is still in `packages/solid-cache/lib/entry/expiration.ts:61`
(`seconds(Number(maxAge)).ago()`), where `maxAge: true` expires entries older than one second and Ruby raises
(`vendor/solid_cache/v1.0.10/app/models/solid_cache/entry/expiration.rb:42`, `max_age.seconds.ago`).

## Acceptance criteria

- `seconds`, `minutes`, `hours`, `days` and `weeks` raise `NoMethodError` with Ruby's message for a receiver that is not
  a `Numeric`. `months` and `years` do the same for one that is not an `Integer`, which is where Rails defines them
  (`core_ext/integer/time.rb`).
- A `Duration` receiver works, as `90.days.seconds` does in Ruby through `Duration#method_missing`.
- `entry/expiration.ts` calls `seconds(maxAge)` without `Number(...)`.
- The three devise-security guards and their `@inventedArm` receipts are deleted, and the existing tests in
  `packages/devise-security/test/models.trails.test.ts` still pass.
