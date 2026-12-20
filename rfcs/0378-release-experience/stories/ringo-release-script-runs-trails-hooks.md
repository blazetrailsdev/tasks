---
title: "ringo-release-script-runs-trails-hooks"
status: claimed
updated: 2026-12-20
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: null
claim: "2026-12-20T04:20:49Z"
assignee: "ringo-release-script-runs-trails-hooks"
blocked-by: null
closed-reason: null
---

**Repo:** btwebooks (ringo).

## Context

trails#11571 added `scripts/release-hooks.test.ts`, which pushes a `pnpm release:version` commit through the real `.husky/pre-commit` and `.husky/pre-push` in an unbuilt checkout. ringo's release script still exports `HUSKY=0` (btwebooks `abd1186`, `webhook/releases.go` `releaseScript`). This is the second criterion of `release-hooks-end-to-end-in-an-unbuilt-worktree`, split out because it is in another repo.

## Acceptance criteria

- With trails#11571 merged and green, btwebooks drops `export HUSKY=0` from the release script.
- A release run commits and pushes its release:version commit with the hooks on.
