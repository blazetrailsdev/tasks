---
title: "The release run page draws ringo's steps, in the order the log gives them"
status: done
updated: 2026-12-12
rfc: "0378-release-experience"
cluster: run-page
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trailmap#271
claim: "2026-12-12T15:07:25Z"
assignee: "release-dialog-shows-what-ships"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

trailmap `app/models/release.ts` `RELEASE_STEPS` names `pr, ci, merge, preflight, bootstrap, tag, publish`. ringo's runner (btwebooks `webhook/releases.go`, `releaseScript`) prints `checkout, install, bootstrap-dry-run, bootstrap, version, commit, push, pr, checks, merge, release-tag, release`. On alpha0.11, CI, Pre-flight, Tag and Publish stayed "pending" all run, and Bootstrap (run first) was drawn fifth.

## Acceptance criteria

- Steps render in the order their `start` markers appear in the log; steps not yet started follow in ringo's script order.
- Labels and notes match what ringo runs (Pre-flight is `release:bootstrap --dry-run` on `main`, before Bootstrap).
- The Release PR step links the PR from `::release-pr`.
- A test fixture is the marker sequence of a real run (alpha0.11).
