---
title: "redis: add 16 missing API members across 3 files"
status: done
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11633
claim: "2026-12-20T18:20:50Z"
assignee: "redis-api-missing-commands-bitmaps-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `commands/geo.rb → commands/geo.ts`
  - geoadd → geoadd
  - geohash → geohash
  - georadius → georadius
  - georadiusbymember → georadiusbymember
  - geopos → geopos
  - geosearch → geosearch
  - geosearchstore → geosearchstore
  - geodist → geodist
  - \_geoarguments → \_geoarguments
- `commands/hyper_log_log.rb → commands/hyper-log-log.ts`
  - pfadd → pfadd
  - pfcount → pfcount
  - pfmerge → pfmerge
- `keyspace_notifications.rb → keyspace-notifications.ts`
  - keyspace_notifications → keyspaceNotifications
  - channel → channel
  - payload → payload
  - initialize → constructor

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
