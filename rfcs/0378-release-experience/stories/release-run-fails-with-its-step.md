---
title: "A run whose step failed says failed, and its clock ticks"
status: done
updated: 2026-12-12
rfc: "0378-release-experience"
cluster: run-page
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#271
claim: "2026-12-12T15:07:25Z"
assignee: "release-dialog-shows-what-ships"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

On alpha0.11's first run, Bootstrap failed (`npm error code E404`) and the header still said "running" 13 minutes later. The elapsed time only changes on reload, and the `tag` and `release.yml run` links are shown before either exists.

## Acceptance criteria

- A `fail` marker turns the run's badge to failed and names the step.
- Elapsed time ticks in the page.
- Tag and release.yml links render as "not yet" until their marker or run exists.
- The index's "Recent runs" badge agrees with the published table (alpha0.10 showed `error` but was published).
