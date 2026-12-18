---
title: "ringo: run every tasks mutation through trailmap's API instead of the CLI"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: [trailmap-rfc-mutation-endpoints]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`runTasksCLIFor` (btwhooks `webhook/spawnloop.go:1162`) runs `tsx src/cli.ts`
for done `--pr`, release, status-set, priority, close, record-spawn,
rfc-status, rfc-priority (call sites: `spawnloop.go` ~3080–3270 and 3733,
`rfcs.go:1218,1312`, `tasksingest.go:149,173`).

## Acceptance criteria

- [ ] Each verb is a `trailmapPost` to the matching `/stories/*` or `/rfcs/*`
      route; no `runTasksMutation` call remains.
- [ ] Claim/race outcomes keep their meaning ("lost the race" vs "pick another").
- [ ] A failed done-after-merge is retried, not dropped.
