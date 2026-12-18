---
title: "ringo: read the index, events, bundles and prompt story bodies from trailmap"
status: blocked
updated: 2026-12-18
rfc: "0393-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: ["trailmap-story-body-json-route"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

This supersedes 0136's `land-the-ringo-read-model-deletion`, whose branch is
gone. Readers in btwhooks `webhook/`: `loadTaskIndex` (`spawnloop.go:1463`,
`rfccharts.go:226`), `taskEventLines` (`velocity.go:308`, `rfccharts.go:286`),
`loadTaskEventsFromDB` (`rfcmarks.go:121`), the CLI bundle fetch
(`spawnloop.go:1137`), and prompt prose (`spawnloop.go:1836,1942`). The page
markdown reads (`rfcs.go:285`, `story.go:158–295`) stay on the read-only
checkout.

## Acceptance criteria

- [ ] Every reader listed above uses `trailmapGet`. The `story`, `rfc`,
      `taskIndex` and `taskEvent` structs are unchanged.
- [ ] `TASKS_SOURCE=disk` restores the old readers for one release.
- [ ] While `/index` fails, the loop does not spawn and logs once per outage.
- [ ] The prompt rendered for a fixture story is byte-identical before and after.
- [ ] Tests serve a fake trailmap instead of writing `index.json`.
