---
title: "ringo: test HandleParityPage and openTasksDB, which trailmap vendors"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

This is work in ringo (btwebooks). `go test ./webhook -coverprofile` over the tests in `parity_test.go`, `tasksdb_test.go` and `taskswrite_test.go` at `a73b31b` gives 0% for two functions in files trailmap vendors, and no `*_test.go` names either:

- `HandleParityPage` (`webhook/parity.go:575`), exported. trailmap's `scripts/vendor-ringo.sh` calls it to extract `/graphs/parity`'s CSS, JS and cards, so a change in the page's shape is first noticed at a re-vendor.
- `openTasksDB` (`webhook/tasksdb.go:76`). It has had no caller since `8cfc9cb`; `ringo-drop-direct-tasks-access` kept it for the ringo-owned tables. trailmap's write protocol requires its handle to be read-only with a 5000 ms busy timeout (`docs/write-protocol.md`), which trailmap checks only as text.

## Acceptance criteria

- [ ] A ringo test calls `HandleParityPage` and requires a 200 with a `<style>` block, a `<script>` block and the `<div id="err"` that `vendor-ringo.sh` cuts on.
- [ ] A ringo test opens a scratch database through `openTasksDB` and requires a write to fail and `PRAGMA busy_timeout` to answer 5000, or `openTasksDB` is deleted if no ringo-owned table needs it.
- [ ] `go test ./webhook` passes.
