---
title: "redis: add 19 missing API members in pipeline.rb (part 5/8)"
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

- `pipeline.rb → pipeline.ts (part 5/8)`
  - ft_aggregate → ftAggregate
  - ft_explain → ftExplain
  - ft_alter → ftAlter
  - ft_cursor_read → ftCursorRead
  - ft_cursor_del → ftCursorDel
  - ft_profile → ftProfile
  - ft_hybrid_search → ftHybridSearch
  - ft_sugadd → ftSugadd
  - ft_sugget → ftSugget
  - ft_suglen → ftSuglen
  - ft_sugdel → ftSugdel
  - ft_spellcheck → ftSpellcheck
  - ft_synupdate → ftSynupdate
  - ft_syndump → ftSyndump
  - ft_tagvals → ftTagvals
  - ft_aliasadd → ftAliasadd
  - ft_aliasupdate → ftAliasupdate
  - ft_aliasdel → ftAliasdel
  - ft_aliaslist → ftAliaslist

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
