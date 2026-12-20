---
title: "omniauth: port 29 missing tests across 5 files"
status: done
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: omniauth-tests
packages:
  - "omniauth"
deps: []
deps-rfc: []
est-loc: 406
priority: null
pr: trails#11603
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package omniauth --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `omniauth/failure_endpoint_spec.rb → failure-endpoint.test.ts`
  - redirects with the strategy, origin and SCRIPT_NAME
  - is a redirect
  - includes the SCRIPT_NAME
  - respects the globally configured path prefix
  - respects the custom path prefix configured on the strategy
  - includes the origin (escaped) if one is provided
  - escapes the message key
- `omniauth/strategy/class_methods_spec.rb → strategy/class-methods.test.ts`
  - leaves the default options alone when given neither options nor a block
  - looks the dispatch methods up once per class
  - remembers a false answer too
  - returns nil when setting args
  - keeps an Array subclass as the list of args
  - runs the uid blocks with the strategy instance as self
  - runs the info blocks with the strategy instance as self
  - runs the credentials blocks with the strategy instance as self
  - runs the extra blocks with the strategy instance as self
- `omniauth/strategy/fetchers_spec.rb → strategy/fetchers.test.ts`
  - uses the uid from the most specific class and runs it on the instance
  - runs the info, credentials, and extra blocks on the instance
  - builds the auth hash with the strategy name as the provider
  - is not skipping info when the skip_info callable is falsy for the uid
- `omniauth/strategy/test_mode_spec.rb → strategy/test-mode.test.ts`
  - passes requests outside of authentication to the app without mocking a callback
  - runs the setup phase
  - sets omniauth.params to an empty hash when the session has none
  - does not set omniauth.auth when a failure is mocked
- `omniauth/test/phony_session_spec.rb → test/phony-session.test.ts`
  - calls the app with the env and returns its response
  - adds an empty session when the env has none
  - adds an empty session when the env session is nil
  - uses the session already in the env
  - keeps the same session across requests

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package omniauth --missing` no longer lists any of them.
