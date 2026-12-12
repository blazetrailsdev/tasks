---
title: "After the merge, the run page reads Tag and Publish from GitHub"
status: done
updated: 2026-12-12
rfc: "0378-release-experience"
cluster: run-page
packages: [scripts]
deps: [release-run-page-follows-ringo-markers]
deps-rfc: []
est-loc: 120
priority: null
pr: trailmap#271
claim: "2026-12-12T15:07:25Z"
assignee: "release-dialog-shows-what-ships"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

On alpha0.11, ringo's run ended at red checks, the operator fixed and merged trails#11360, and release-tag.yml and release.yml ran and published. The run page could not see any of it: it reads only ringo's log.

## Acceptance criteria

- Given the merge commit (`::release-sha`, or the PR's), Tag and Publish states come from the workflow runs for that commit and tag when the log has no marker for them.
- The page shows a published run as published, with the release.yml link.
