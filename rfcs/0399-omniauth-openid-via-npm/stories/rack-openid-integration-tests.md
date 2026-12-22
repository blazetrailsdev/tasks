---
title: "rack-openid integration tests against a TS test OpenID provider"
status: in-progress
updated: 2026-12-22
rfc: "0399-omniauth-openid-via-npm"
cluster: oid-rack
packages: ["omniauth-openid"]
deps:
  - rack-openid-middleware
  - rack-openid-simple-auth
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11698
claim: "2026-12-21T23:19:40Z"
assignee: "rack-openid-integration-tests"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 6 and open question 1. `test_integration.rb` (23) runs against
`rots`, which is built on ruby-openid's `server.rb`. npm has no provider.

## Acceptance criteria

- [ ] `test/support/rots.ts` is a minimal provider (`associate`,
      `checkid_setup`, `check_authentication`, `?openid.success=true`),
      hooked into npm `openid`'s fetch the way `MockFetcher` is in Ruby.
- [ ] All 23 `test_integration.rb` examples pass under `parity:test`.
