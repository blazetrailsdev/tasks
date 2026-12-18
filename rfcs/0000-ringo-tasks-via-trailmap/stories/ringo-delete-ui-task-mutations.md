---
title: "ringo: delete the UI's task-mutation handlers; Skip deprioritizes through trailmap"
status: blocked
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

ringo's UI is soft-deprecated (owner decision, 2026-12-18). Handlers in btwhooks
`webhook/`: `HandleRFCStatus`, `HandleRFCPriority`, `HandleRFCReadyDrafts`
(`rfcs.go`); `HandleStoryReady`, `HandleStoryTop`, `HandleStoryClose`
(`spawnloop.go` ~3080–3110); `HandleSkip` (`spawnloop.go:3049`), which advances
the loop with `markSpawned` and calls `deprioritize` (`tasks priority <id>
9000000`).

## Acceptance criteria

- [ ] RFC status, priority and ready-drafts, and story ready, top and close
      handlers are deleted with their routes and tests. Their buttons become
      links to the matching trailmap page (`rfc/:id`, `story/:id`).
- [ ] Skip stays: it still calls `markSpawned`, and `deprioritize` POSTs
      `/stories/priority`.
- [ ] `go build ./... && go vet ./... && go test ./...` passes.
