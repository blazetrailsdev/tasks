---
title: "Release pages print UTC when they say UTC"
status: done
updated: 2026-12-12
rfc: "0378-release-experience"
cluster: run-page
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trailmap#271
claim: "2026-12-12T15:07:25Z"
assignee: "release-dialog-shows-what-ships"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

alpha0.11's second run started 17:47 UTC (GitHub's timestamps). `/releases/0.1.0-alpha0.11` said "started 2026-12-11 12:47 UTC": Eastern time, labelled UTC.

## Acceptance criteria

- Every time on `/releases` and a run page is UTC, with a test that runs under a non-UTC `TZ`.
- The `rails/` twin prints the same strings.
