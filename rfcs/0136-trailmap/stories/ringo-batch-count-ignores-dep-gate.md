---
title: "ringo-batch-count-ignores-dep-gate"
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

ringo's RFC page counts what "Spawn batch" could take (`BatchCount`, btwebooks `webhook/rfcs.go:305`): every ready story, plus drafts under a `draft`/`backlog` RFC. Its batch itself (`rfcBatch` via `dispatchableStories`, `webhook/spawnloop.go`) leaves out dep-held stories (`unmetDeps`) and in-flight ones (`freeStories`). So ringo's own page shows the button, and a count, for an RFC whose only candidates wait on an open dep. Clicking it returns 409. trailmap#268 fixed the same mismatch on trailmap's side.

## Acceptance criteria

- `BatchCount` counts only what `rfcBatch` could lead with: not dep-held, not in flight, and of a wanted status. Share the predicate rather than restating it.
- A Go test: a backlog or draft RFC whose only draft is dep-held shows no `batchBtn`.
