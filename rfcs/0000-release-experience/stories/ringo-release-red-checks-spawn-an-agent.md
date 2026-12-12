---
title: "Red checks on a release PR spawn an agent and the run keeps watching"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: ringo-runner
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

btwebooks `webhook/releases.go`: `gh pr checks "$pr" --watch … || { step checks fail; exit 1; }`. trailmap's dialog and CI step both promise "red starts an agent on the PR". On trails#11360 Quickstart went red, no agent came, and the run died before the merge.

## Acceptance criteria

- Red checks spawn one agent on `release/v<v>` (as ringo does for other PRs) unless `main` is red with the same failure and the central fixer owns it, in which case the run waits for `main`.
- The run keeps watching through the merge, tag and publish, and prints `::release-agent <pane>` for the page to link.
- A test of the script path with a stubbed `gh`.
