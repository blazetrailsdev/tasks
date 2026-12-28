---
title: "Prove ringo's pr_states write survives a locked or migrating database: ack after commit, retry on SQLITE_BUSY"
status: ready
updated: 2026-10-15
rfc: "0136-trailmap"
cluster: null
packages: []
deps:
  - move-tracker-state-into-the-database
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#25 established the shared-SQLite write protocol (`docs/write-protocol.md`, `config/write-protocol.ts` in
trailmap). Its "When the database is locked or migrating" section is a requirement on ringo: a trailmap redeploy, or
a migration holding the write lock, must not drop a webhook event.

ringo has the mechanism, `webhook/taskswrite.go` in btwhooks (`0eeb2e1`): the retry, the backoff and the
acknowledge-after-commit path. Nothing calls it, because ringo owns no table yet.
`move-tracker-state-into-the-database` adds the first, `pr_states`, and its criteria say that table is written
through this path from its first write. `tracker-state.json` stays the source of truth through that story's soak, so
no event depends on the new path before it is proved here.

This story comes after it. It moves the webhook acknowledgement behind the commit and proves the behaviour under a
held lock.

## Acceptance criteria

- ringo acknowledges a webhook delivery only after its row is committed, so GitHub redelivers anything unacknowledged.
- `SQLITE_BUSY` after the 5000ms busy timeout is retried with backoff (1s doubling, capped at 30s), never dropped.
- A write failing for a schema reason (`no such column`) during a migration is retried the same way.
- The writable ringo DSN keeps `_pragma=busy_timeout(5000)`, and its table appears as `ringo` in trailmap's `tableOwners`. trailmap's `test/config/write-protocol.test.ts` requires `mode=ro` while ringo owns no table.

## Definition of done

A ringo test holding an exclusive lock on the file past the timeout shows the event is written after release, not lost.

## Verification

Re-vendor ringo into trailmap (`scripts/vendor-ringo.sh`) and `pnpm test` stays green.
