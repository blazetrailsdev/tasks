---
title: "trailmap: re-vendor ringo after its read model is deleted"
status: in-progress
updated: 2026-12-26
rfc: "0393-ringo-tasks-via-trailmap"
cluster: ringo-cleanup
packages: []
deps: ["ringo-drop-direct-tasks-access"]
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#298
claim: "2026-12-26T21:38:08Z"
assignee: "trailmap-revendor-ringo-after-read-model-deletion"
blocked-by: null
closed-reason: null
---

## Context

`scripts/vendor-ringo.sh` vendors every ringo Go file that touches SQL, which it
finds by grepping for SQL patterns, into `vendor/ringo/db/` (today `parity.go`,
`tasksdb.go` and `taskswrite.go`) for `test/config/write-protocol.test.ts`.
`ringo-drop-direct-tasks-access` shrinks `tasksdb.go`.

## Acceptance criteria

- [ ] Re-vendor ringo at the post-cleanup commit, and check that stale files are
      removed from `vendor/ringo/db/`.
- [ ] `docs/write-protocol.md` is updated if the set of SQL-touching files
      changed.
- [ ] `pnpm test` is green, including the write-protocol test.
