---
title: "Red checks on a release PR spawn an agent and the run keeps watching"
status: blocked
updated: 2026-12-14
rfc: "0378-release-experience"
cluster: ringo-runner
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-12-14T00:11:12Z"
assignee: "ringo-release-red-checks-spawn-an-agent"
blocked-by: "Code is written and tested (btwebooks branch release-red-checks, 8f9bc63); waiting on the operator's go-ahead to merge and deploy it, tracked by deploy-ringo-release-red-checks. btwebooks has no GitHub remote, so there is no PR."
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

btwebooks `webhook/releases.go`: `gh pr checks "$pr" --watch … || { step checks fail; exit 1; }`. trailmap's dialog and CI step both promise "red starts an agent on the PR". On trails#11360 Quickstart went red, no agent came, and the run died before the merge.

## Acceptance criteria

- Red checks spawn one agent on `release/v<v>`, unless every failing check also fails on `main`'s latest completed CI run (matched by check name). In that case the failure is `main`'s, the central CI fixer owns it, and the run waits.
- The wait polls `main` every 5 minutes for at most 4 hours. If `main` goes green, the release branch is rebased on it and checks re-run. If the wait expires, the run fails with "main stayed red", which frees the next daily run.
- The run keeps watching through the merge, tag and publish, and prints `::release-agent <pane>` for the page to link.
- A test of the script path with a stubbed `gh`.
