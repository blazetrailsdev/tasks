---
title: "devise: un-skip 1 non-permanent skipped tests"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: devise-tests
packages:
  - "devise"
deps:
  - devise-test-app-initializer-omniauth-providers
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-20T02:39:10Z"
assignee: "devise-api-missing-generators-mongoid-devise-generator-and-more"
blocked-by: "waits on porting the omniauth-facebook and omniauth-openid strategies (routes_test 'map omniauth callbacks' needs the :facebook provider); operator 2026-12-20: RFC for the strategy ports to be opened later"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package devise` on `3d2c9df2a7`).

- `routes_test.rb → packages/devise/test/routes.test.ts:`
  - L172: map omniauth callbacks

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package devise` shows no non-permanent skips in these files.
