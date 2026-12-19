---
title: "release-run-page-resumes-an-exited-runner"
status: in-progress
updated: 2026-12-19
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 70
pr: trails#11578
claim: "2026-12-19T18:05:57Z"
assignee: "release-steps-carry-time-and-ringo-trims-the-run"
blocked-by: null
closed-reason: null
---

## Context

Split from `release-run-page-says-when-the-runner-is-gone`. trailmap now tells the runner apart from the PR (`runnerState`, `app/models/release.ts`) and tells the operator what is left. ringo offers no way to resume a run that exited with the release PR still open (btwebooks `webhook/releases.go`, `releaseScript`), so the page has no "Resume run" action.

## Acceptance criteria

- ringo accepts a resume of a failed release run whose PR is still open, starting from the step after the last one that succeeded.
- The run page shows "Resume run" when ringo offers it, and posts it through the fleet control relay.
