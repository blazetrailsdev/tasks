---
title: "ringo posts npm auth links and ready-to-merge to trailmap as they happen"
status: done
updated: 2026-12-15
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
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

The npm approval link (`https://www.npmjs.com/auth/cli/<id>` or `/login/cli/<id>`) is printed only in the release pane's log.

## Acceptance criteria

- The runner's watch loop posts each new npm link once, within seconds of it appearing, and posts ready-to-merge when the release PR's checks and the trailmap rc bump PR's checks are both green.
- A failed post is logged and does not stop the run.
