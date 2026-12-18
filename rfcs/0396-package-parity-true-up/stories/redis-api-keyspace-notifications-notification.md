---
title: "redis: add 15 missing API members in keyspace_notifications/notification.rb"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `keyspace_notifications/notification.rb → keyspace-notifications/notification.ts`
  - family → family
  - db → db
  - event → event
  - key → key
  - subkeys → subkeys
  - channel → channel
  - payload → payload
  - pattern → pattern
  - initialize → constructor
  - subkey → subkey
  - subkey_family? → isSubkeyFamily
  - to_h → toH
  - eql? → isEql
  - hash → hash
  - frozen_copy → frozenCopy

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
