---
title: "connection-pool: un-skip 1 non-permanent skipped tests"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: connection-pool-tests
packages:
  - "connection-pool"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: "needs timeout-interrupts-blocked-body: Node cannot interrupt the awaited body, so the pool is not checked in when Timeout raises"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package connection-pool` on `3d2c9df2a7`).

- `test_connection_pool.rb → packages/connection-pool/test/connection-pool.test.ts:`
  - L159: with timeout

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package connection-pool` shows no non-permanent skips in these files.
