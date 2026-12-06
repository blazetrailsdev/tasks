---
title: "ringo's merge deploy runs trailmap's scripts/deploy.sh, so the Rails twin redeploys with every merge"
status: draft
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#257 found why trailmap-rails ran a 9-day-old build. ringo's merge deploy (btwebooks `webhook/deploys.go`, the `script :=` in `deploy`) runs `git push dokku <sha>:refs/heads/trunk` directly. It never runs `scripts/deploy.sh`, so the twin step and its staleness checks, including the new GIT_REV check, never run on a merge. Commit 1de3213 on the local btwebooks branch `trailmap-deploy-script-and-rfc-restart` fixes this. When the merged sha ships `scripts/deploy.sh`, ringo runs it from a detached worktree of that sha and uses its exit status as the verdict. That branch is unpushed, because btwebooks' only remote deploys on push.

## Acceptance criteria

- 1de3213 is merged to btwebooks main and ringo is redeployed.
- After the next trailmap merge, `trailmap.web.1` and `trailmap-rails.web.1` both carry `GIT_REV` = that merge's sha.
- If a merge deploy runs for longer than the 30-minute `deployTimeout`, raise the timeout, since the twin build now runs inside it.
