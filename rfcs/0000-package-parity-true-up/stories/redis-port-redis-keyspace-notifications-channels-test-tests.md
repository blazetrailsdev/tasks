---
title: "redis: port 13 missing tests from redis/keyspace_notifications/channels_test.rb"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 182
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 13 Ruby tests with no TS counterpart.

- `redis/keyspace_notifications/channels_test.rb → redis/keyspace-notifications/channels.test.ts`
  - keyspace channel for db and key
  - keyevent channel
  - subkeyspace channel
  - subkeyevent channel
  - subkeyspaceitem channel joins key and subkey with newline
  - subkeyspaceitem rejects newline in key
  - subkeyspaceitem allows newline in subkey
  - subkeyspaceevent channel joins event and key with pipe
  - builders accept db wildcard
  - builders reject invalid db
  - builders return binary strings
  - builders do not mutate arguments
  - glob escape

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
