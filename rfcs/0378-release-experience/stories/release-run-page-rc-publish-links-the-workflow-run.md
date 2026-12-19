---
title: "release-run-page-rc-publish-links-the-workflow-run"
status: in-progress
updated: 2026-12-19
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 80
pr: trails#11578
claim: "2026-12-19T18:05:57Z"
assignee: "release-steps-carry-time-and-ringo-trims-the-run"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin.

## Context

trails#11539 made release.yml publish the rc through a pool of 8 (`.github/workflows/release.yml`, Publish step). The story `trails-release-rc-publish-in-parallel` also asked that the run page's rc-publish step link the release.yml run and show the rc version it waits for. That is trailmap work (`app/models/release.ts`, step rendering), so it is filed here.

## Acceptance criteria

- The rc-publish step on the run page links the release.yml workflow run for the release branch.
- It shows the rc version it waits for (`<version>-rc.g<sha7>`).
- Both apps render it, and a test covers a captured log.
