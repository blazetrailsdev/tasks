---
title: "Test deploy.sh's twin GIT_REV check and bench-rails-vs-trails' mixed-sha refusal"
status: draft
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#257 added two guards with no automated test, because both read `docker inspect` on the box:

- `scripts/deploy.sh`, twin step: fails when `trailmap-rails.web.1`'s `GIT_REV` is not the deployed sha.
- `scripts/bench-rails-vs-trails.mjs` `gitRev()`: refuses to run when the two containers' `GIT_REV`s differ or cannot be read, unless `--allow-mixed-sha` is passed.

CI already tests deploy.sh's image-layer check with stubbed commands (#219), so the same approach can cover these.

## Acceptance criteria

- A CI test runs deploy.sh's twin step against a stub `docker` and `dokku`, and asserts that a mismatched GIT_REV fails with the "different commits" message and a matching one passes.
- A test runs the bench script against a stub `docker` that reports different GIT_REVs, then one that fails, and asserts exit status 1 without `--allow-mixed-sha` and a warning with it.
