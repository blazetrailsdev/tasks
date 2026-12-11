---
title: "website-docs-build-doubled-after-every-package-api-reference"
status: draft
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `Website` job's `Build docs (typedoc + VitePress)` step went from a 2.6 min median to 5.7–7.2 min on main at 812106ec34 (2026-12-06 16:15, "docs(website): add every published package to the API reference", #11184). Every main push before it ran 2.2–3.4 min; every one after ran 4.8–7.2. The job median went from 3.7 to 6.7 min.

## Acceptance criteria

- Bring `Build docs` back to at most ~3.5 min median on main while keeping every published package in the API reference.
- Investigate in order: typedoc runs one program per package vs one combined run; type-checking during typedoc (`skipErrorChecking`); caching typedoc output keyed on package `dist` hashes; running the full docs build only on main/schedule and a fast link-check build on PRs.
- The PR body has a before/after table of the step's duration.
