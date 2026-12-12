---
title: "Release pages print UTC when they say UTC"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: run-page
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

alpha0.11's second run started 17:47 UTC (GitHub's timestamps). `/releases/0.1.0-alpha0.11` said "started 2026-12-11 12:47 UTC": Eastern time, labelled UTC.

## Acceptance criteria

- Every time on `/releases` and a run page is UTC, with a test that runs under a non-UTC `TZ`.
- The `rails/` twin prints the same strings.
