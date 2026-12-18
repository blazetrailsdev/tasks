---
title: "ringo: delete the UI's task-mutation handlers and link to trailmap's pages"
status: draft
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
blocked-by: null
closed-reason: null
---

## Context

ringo's UI is soft-deprecated (owner decision, 2026-12-18), so its mutation
buttons are removed rather than ported. Handlers in btwhooks `webhook/`:
`HandleRFCStatus`, `HandleRFCPriority`, `HandleRFCReadyDrafts` (`rfcs.go`), and
`HandleStoryReady`, `HandleStoryClose` and the Skip button's `deprioritize`
(`spawnloop.go` ~3040–3240). trailmap's pages serve each one
(`rfc/:id/{status,priority,ready-drafts}`, `story/:id/{ready,close,top,…}`).

Operator-worked in `deanmarano/btwebooks`.

## Acceptance criteria

- [ ] The handlers, their routes and their tests are deleted.
- [ ] Each removed button is replaced with a link to the matching trailmap page,
      or removed if trailmap has no equivalent.
- [ ] `go build ./... && go vet ./... && go test ./...` passes.
