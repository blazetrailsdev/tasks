---
title: "Await a strategy's validity check in Warden's proxy"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - warden
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:49Z"
assignee: "warden-awaits-strategy-validity"
blocked-by: null
---

## Context

`packages/warden/lib/proxy.ts:304` calls `strategy.isValid()` without awaiting it, and
`packages/warden/lib/strategies/base.ts:47` types it as `boolean`. devise-webauthn's two
strategies ask the challenge store in `valid?` (`lib/devise/strategies/passkey_authenticatable.rb`),
and both stores are async in trails. A promise is truthy, so without this change the passkey
strategy would run on every sign-in.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] `_runStrategiesFor` awaits `isValid()`, and the type allows a promise of a boolean.
- [ ] A test with a strategy whose `isValid` resolves to `false` shows it is not run. It fails on `main`.
- [ ] Strategies with a sync `isValid` behave as before, in the same order.
