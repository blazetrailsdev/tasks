---
title: "release-steps-carry-time-and-ringo-trims-the-run"
status: in-progress
updated: 2026-12-19
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 50
pr: trails#11578
claim: "2026-12-19T18:05:57Z"
assignee: "release-steps-carry-time-and-ringo-trims-the-run"
blocked-by: null
closed-reason: null
---

## Context

Split from `release-pages-show-where-the-time-went` and `release-run-page-failure-has-a-summary-and-a-retry`, which shipped the trailmap-only parts. ringo's step markers carry no time (btwebooks `webhook/releases.go:272`, `step() { printf '\n::release-step %s %s\n' ... }`), so trailmap cannot say how long a step took. `/releases`' "Recent runs" (trailmap `app/views/releases/index.html.tse`) has only `releases.json`'s row per run, not its log, so it cannot name the failed step. Each pane log is ~39 MB because the run's `logFile` is the whole pane history (`releases.json` `logFile`).

## Acceptance criteria

- ringo prints each `::release-step` marker with a UTC timestamp, and trailmap's `runSteps` (`app/models/release.ts`) gives each finished step its duration and a waiting-on-you step how long it waited.
- ringo's `releases.json` row records the failed step; "Recent runs" shows "failed at <Step>".
- ringo's run log starts at the run's first marker, not at the pane's history.
- ringo keeps a failed run's worktree for 24 hours and says where it is.
- /releases shows a one-line "next release" summary: commits since the last tag, `main` CI with its last completed result, and any run in flight.
