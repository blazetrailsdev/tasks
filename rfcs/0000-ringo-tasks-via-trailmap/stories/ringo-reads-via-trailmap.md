---
title: "ringo: read the index, events, bundles and story bodies from trailmap"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: ["trailmap-story-body-json-route"]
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

This supersedes RFC 0136's `land-the-ringo-read-model-deletion`. Its branch
(`retire-the-go-read-model`) is gone from btwebooks, so the work starts over.
Readers in btwhooks `webhook/`: `loadTaskIndex` (`spawnloop.go:1463`,
`rfccharts.go:226`), `taskEventLines` (`velocity.go:308`, `rfccharts.go:286`),
`loadTaskEventsFromDB` (`rfcmarks.go:121`), bundle fetch through the CLI
(`spawnloop.go:1137`), and story prose from disk (`spawnloop.go:1836,1942`).

Lands in `deanmarano/btwebooks` by commit to main and a dokku deploy. Worked
by an operator, not the loop.

## Acceptance criteria

- [ ] Every reader above uses `trailmapGet` (`/index`, `/events`,
      `/stories/next-bundle`, the story-body route). The `story`, `rfc`,
      `taskIndex` and `taskEvent` structs are unchanged.
- [ ] `TASKS_SOURCE=disk` restores the old readers for one release.
- [ ] While `/index` fails, the loop does not spawn and logs once per outage.
- [ ] The prompt rendered for a fixture story is byte-identical before and after.
- [ ] Tests serve a fake trailmap instead of writing `index.json`.
