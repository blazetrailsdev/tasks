---
title: "rfc-page-batch-button-ignores-ringo-in-flight"
status: draft
updated: 2026-12-10
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap's RFC page decides whether to offer "Spawn batch" from the database (`canBatch` in `app/controllers/rfc-pages-controller.ts`, `@can_batch` in `rails/app/controllers/rfc_pages_controller.rb`). Since trailmap#268 it follows ringo's `dispatchableStories` and `unmetDeps` gates. It cannot apply `freeStories` (btwebooks `webhook/lanes.go:193`): a story ringo spawned moments ago, or one whose worktree is busy, is in-flight only in ringo's memory. Such a story is unassigned in the database until its claim lands. So an RFC whose only candidates are in flight shows a button that 409s.

## Acceptance criteria

- The RFC page hides "Spawn batch" when ringo's batch would come back empty. For example, ask ringo for its `BatchCount` (or a batch dry-run) for the RFC, or have ringo publish its in-flight story ids where trailmap can read them.
- A test on each side for an RFC whose only candidate is in flight.
