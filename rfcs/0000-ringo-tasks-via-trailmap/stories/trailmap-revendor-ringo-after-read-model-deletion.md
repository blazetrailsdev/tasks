---
title: "trailmap: re-vendor ringo after its read model is deleted"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cleanup
packages: []
deps: ["ringo-drop-direct-tasks-access"]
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

`scripts/vendor-ringo.sh` vendors ringo's handle-opening Go files (today
`webhook/tasksdb.go` and `webhook/parity.go`) into `vendor/ringo/db/` for
`test/config/write-protocol.test.ts`, as `docs/write-protocol.md` describes.
`ringo-drop-direct-tasks-access` shrinks `tasksdb.go` and may rename it.

## Acceptance criteria

- [ ] Re-vendor ringo at the post-cleanup commit. The script's file list and
      `docs/write-protocol.md` name the files that still open a handle.
- [ ] `pnpm test` is green, including the write-protocol test.
