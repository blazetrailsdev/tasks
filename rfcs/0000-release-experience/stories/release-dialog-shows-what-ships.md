---
title: "The New release dialog shows what will ship and whether main is green"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: run-page
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

alpha0.11 was nearly started while `main` was red for the second run in a row, with a central fixer on it. The dialog showed only a version box. It also did not say that 50 commits and a new package (pagy) would ship.

## Acceptance criteria

- The dialog shows the commit count since the last tag, the packages that will be published for the first time, and `main` head's CI (green, red with the streak length, or running), linked.
- Start is disabled, with a reason, while `main` is red or a run is in flight.
- The dialog says where the operator will be needed: npm approvals and the merge.
