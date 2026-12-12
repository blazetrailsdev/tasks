---
title: "After publish, ringo re-pins trailmap's bump PR from the rc to the release"
status: ready
updated: 2026-12-12
rfc: "0378-release-experience"
cluster: rc-consumer
packages: [scripts]
deps: [ringo-release-opens-trailmap-rc-bump]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`).

## Acceptance criteria

- On Publish ok, ringo moves the bump PR's pins from `<v>-rc.<sha7>` to `<v>`, re-runs `pnpm install` and the OpenAPI regen, and marks the PR ready.
- The run page shows the bump PR, with its checks, as the run's last step.
