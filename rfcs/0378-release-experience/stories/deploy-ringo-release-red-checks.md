---
title: "Merge and deploy ringo's red-checks release runner"
status: in-progress
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trailmap#278
claim: "2026-12-15T21:20:47Z"
assignee: "deploy-ringo-release-red-checks"
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks). It has no GitHub remote, only dokku, so this cannot be a PR.

## Context

The code for `ringo-release-red-checks-spawn-an-agent` is written and not merged or deployed: commit 8f9bc63 on btwebooks branch `release-red-checks` (worktree `.claude/worktrees/release-red-checks`), one commit on top of `main` 6fc0f85. `go test ./...` passes, including `webhook/releases_script_test.go`, which runs `releaseScript` against a stubbed `gh`. It has had no review. Do not write it again.

Restarting ringo kills a release in flight (`NewReleaseStore` retires running runs and tears down their panes), so deploy only when `/api/releases` has no running run. v0.1.0-alpha0.12 was running when this was filed.

## Acceptance criteria

- With the operator's go-ahead, 8f9bc63 is merged to btwebooks `main` and deployed to dokku while no release is running.
- `POST /worker/spawn` answers on ringo's internal port 8081, which the script calls.
- trailmap's CI step note and New release dialog say again that red checks start an agent or wait for `main`. `release-run-page-review-fixes` takes that wording out until this is live.
- `ringo-release-red-checks-spawn-an-agent` is marked done.
