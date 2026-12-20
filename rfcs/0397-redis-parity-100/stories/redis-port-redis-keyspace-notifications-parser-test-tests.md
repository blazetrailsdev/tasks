---
title: "redis: port 29 missing tests from redis/keyspace_notifications/parser_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 406
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `redis/keyspace_notifications/parser_test.rb → redis/keyspace-notifications/parser.test.ts`
  - parses keyspace
  - parses keyevent
  - parses key containing colons
  - parses subkeyspace multiple subkeys
  - parses subkeyevent
  - parses subkeyevent key containing pipe
  - parses subkeyspaceitem
  - parses subkeyspaceitem subkey containing newline
  - parses subkeyspaceevent
  - parses subkeyspaceevent key containing pipe
  - parses subkeys containing delimiters
  - parses binary keys and subkeys
  - preserves duplicate subkeys in order
  - single subkey still length prefixed
  - parses empty subkey
  - accepts db wildcard channel
  - carries pattern and raw strings
  - returns nil for non notification channel
  - raises on truncated subkey value
  - raises on oversized length prefix
  - raises on non digit length
  - raises on missing pipe
  - raises on missing comma between subkeys
  - raises on absent subkey list
  - raises on missing newline in subkeyspaceitem
  - raises on empty event names
  - parse error carries channel and payload
  - round trips builder output
  - does not mutate input strings

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
