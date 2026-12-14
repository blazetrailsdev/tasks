---
title: "ringo posts npm auth links and ready-to-merge to trailmap as they happen"
status: blocked
updated: 2026-12-14
rfc: "0378-release-experience"
cluster: release-push
packages: [scripts]
deps: [release-push-subscriptions]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-14T22:45:32Z"
assignee: "ringo-release-posts-operator-events"
blocked-by: "Code is written and tested (btwebooks branch release-operator-events, 73a72b4); waiting on the operator's go-ahead to merge it to btwebooks main and deploy ringo while no release is running. btwebooks has no GitHub remote, so there is no PR. Merges cleanly with release-red-checks (deploy-ringo-release-red-checks)."
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

The npm approval link (`https://www.npmjs.com/auth/cli/<id>` or `/login/cli/<id>`) is printed only in the release pane's log.

## Acceptance criteria

- The runner's watch loop posts each new npm link once, within seconds of it appearing, and posts ready-to-merge when the release PR's checks and the trailmap rc bump PR's checks are both green.
- A failed post is logged and does not stop the run.
