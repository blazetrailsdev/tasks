---
title: "ringo: send release, done, record-spawn and new through trailmap's API"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: ["trailmap-new-story-endpoint", "trailmap-runs-tasks-sync"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The loop's remaining CLI mutations in btwhooks `webhook/`: `release`
(`claimsweep.go:268`), `done --pr` (`mergesweep.go:163`), `record-spawn`
(`tasksingest.go:149,173`), `new` (`ci_fixer.go:321`, `statsfixer.go:148`), and
the ingest trigger (`tasksingest.go:45`). trailmap serves
`POST /stories/{release,done,record-spawn}`, and its dependencies add
`POST /stories` and `POST /tasks-sync`.

Operator-worked in `deanmarano/btwebooks`.

## Acceptance criteria

- [ ] Each call above is a `trailmapPost`. `RunTasksMutation` and
      `runTasksMutationFor` are gone.
- [ ] `release` and `done` keep the CLI's result meanings (lost race vs. not found).
- [ ] `done`, `release` and `new` that fail because trailmap is unreachable are
      queued in memory and retried with backoff.
- [ ] The stats-fixer still adopts an existing story on "already exists".
