---
title: "redis: add 19 missing API members in pipeline.rb (part 6/8)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipeline.rb → pipeline.ts (part 6/8)`
  - ft_dictadd → ftDictadd
  - ft_dictdel → ftDictdel
  - ft_dictdump → ftDictdump
  - ft_config_set → ftConfigSet
  - ft_config_get → ftConfigGet
  - bgrewriteaof → bgrewriteaof
  - bgsave → bgsave
  - config → config
  - monitor → monitor
  - waitaof → waitaof
  - hotkeys_start → hotkeysStart
  - hotkeys_get → hotkeysGet
  - hotkeys_stop → hotkeysStop
  - hotkeys_reset → hotkeysReset
  - shutdown → shutdown
  - slaveof → slaveof
  - slowlog → slowlog
  - sync → sync
  - zmove → zmove

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
