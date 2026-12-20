---
title: "listen: port 5 missing tests from lib/listen/logger_spec.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: listen-tests
packages:
  - "listen"
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package listen --missing --cached` on trails `3d2c9df2a7` reports these 5 Ruby tests with no TS counterpart.

- `lib/listen/logger_spec.rb → listen/logger.test.ts`
  - infers DEBUG level from =
  - infers INFO level from =
  - infers WARN level from =
  - infers ERROR level from =
  - infers FATAL level from =

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package listen --missing` no longer lists any of them.
