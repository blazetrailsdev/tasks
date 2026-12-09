---
title: "ringo: batch-spawn a backlog RFC's drafts, then offer Spawn batch on it"
status: draft
updated: 2026-12-09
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

ringo's batch spawn takes drafts only under a `draft` RFC: `rfcBatch` checks `rc.Status == "draft"` (btwebooks `webhook/spawnloop.go:3370`), and `BatchCount` does the same (`webhook/rfcs.go:301`). A `backlog` RFC (tasks#419, trailmap#264) holds only drafts that are spawned by hand, so its batch comes back empty.

- Accept `backlog` alongside `draft` at both sites.
- Then show "Spawn batch" for a backlog RFC's drafts in trailmap (`canBatch` in `rfc-pages-controller.ts` and `rfc_pages_controller.rb`), with a test on each side.
