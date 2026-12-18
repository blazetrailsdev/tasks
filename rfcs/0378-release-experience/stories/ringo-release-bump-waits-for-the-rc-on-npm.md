---
title: "ringo-release-bump-waits-for-the-rc-on-npm"
status: claimed
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 10
pr: null
claim: "2026-12-18T15:37:26Z"
assignee: "ringo-release-bump-waits-for-the-rc-on-npm"
blocked-by: null
closed-reason: null
---

**Repo:** btwebooks (`webhook/releases.go`, `bump_trailmap`).

## Context

alpha0.14's rc-publish turned ok at 16:54:28 UTC, about 70 seconds after release.yml published its last rc package. trailmap's `pnpm install` then failed with `ERR_PNPM_NO_MATCHING_VERSION @blazetrails/geared-pagination@0.1.0-alpha0.14-rc.g12e7c23`. Two minutes later, some rc version documents still returned 404 (activesupport, geared-pagination) while others returned 200, and no packument showed the `rc` dist-tag yet. npm said "Your package is being processed and may take a few minutes to become available."

`bump_trailmap … || exit 1` then ended the whole release over a propagation delay.

## Acceptance criteria

- Before installing, the bump polls the registry until every public package's `<rc>` version document resolves, for at most 15 minutes. It logs how many packages are still missing.
- If the install still fails on `ERR_PNPM_NO_MATCHING_VERSION`, it retries with backoff before failing.
- A bump failure fails the bump step and records the error, but the runner keeps following the release PR. The release is no longer lost because the smoke test could not start. A real consumer break (typecheck, OpenAPI schema loss) still blocks Ready-to-merge, as the RFC says.
- A script test covers a stubbed registry that 404s twice, then resolves.
