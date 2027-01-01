---
title: "ringo starts a trails release every day at 18:00 America/New_York"
status: blocked
updated: 2027-01-01
rfc: "0136-trailmap"
cluster: ringo-runner
packages: [scripts]
deps: [ringo-release-red-checks-spawn-an-agent, ringo-release-posts-operator-events]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-12-15T22:40:46Z"
assignee: "ringo-daily-release"
blocked-by: "Ruled by the operator 2027-01-01, go ahead. Waits only for tasks#504 to merge, which puts the ruling in this story; then status-set it to ready."
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

Decided 2026-12-11 by the operator: a daily release at 18:00 America/New_York (the operator's zone; ringo's other crons name their zone the same way), which skips when there are no commits since the last tag, when `main` CI is red, or when a release run is in flight.

## Acceptance criteria

- A cron in `webhook/crons.go` shows on ringo's crons page with its last outcome, including the skip reason.
- A skipped day records its reason on the crons page and in the run list.
- The version is the next `alpha` after the last published one.
- Run now / dry run buttons, like the other crons.

## Ruling (operator, 2027-01-01)

Go ahead with daily releases at 18:00 America/New_York, as decided on 2026-12-11. The work is on the local btwebooks branch `ringo-daily-release` (`b7f0695`). Pushing it deploys ringo.
