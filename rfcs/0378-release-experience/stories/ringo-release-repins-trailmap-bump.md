---
title: "After publish, ringo re-pins trailmap's bump PR from the rc to the release"
status: in-progress
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: rc-consumer
packages: [scripts]
deps: [ringo-release-opens-trailmap-rc-bump]
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#278
claim: "2026-12-15T21:20:47Z"
assignee: "deploy-ringo-release-red-checks"
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`).

## Acceptance criteria

- On Publish ok, ringo moves the bump PR's pins from `<v>-rc.<sha7>` to `<v>`, re-runs `pnpm install` and the OpenAPI regen, and marks the PR ready.
- The run page shows the bump PR, with its checks, as the run's last step.
