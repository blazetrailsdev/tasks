---
title: "A commit settled not-run keeps its unread run_coverage row"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap `lib/stats-sync/sync.ts` `settleWithoutStats` records a commit `not-run` and leaves the
`unread` row an earlier run wrote: only `storeParityStats` (`lib/stats-sync/parity-stats.ts:167`)
deletes one. `run_coverage` then says of one commit both that it did not run and that it will be
retried. trailmap#300 works around it in `lib/stats-sync/unread-stats.ts` `unmailedUnreadStats`,
with a `NOT IN` over the `not-run` rows, and any later reader of `scope = 'unread'` needs the same.

## Acceptance criteria

- Settling a commit `not-run` deletes its `unread` row in the same transaction.
- A migration, or the next sync, clears the pairs already stored.
- `unmailedUnreadStats` drops its `NOT IN`, and its job test still passes.
