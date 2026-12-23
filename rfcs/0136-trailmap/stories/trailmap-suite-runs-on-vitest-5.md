---
title: "trailmap: the test suite runs on vitest 5, which the next trails release requires"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11760 moved trails to vitest 5, and its packages now declare `vitest: ^5.0.0` as an optional peer. `package.json` here still has `vitest: ^3.0.0`. Against trails `main` at 139547eb51, installed from local tarballs:

- On vitest 3.2.7 every test file fails: `The requested module 'vitest' does not provide an export named 'TestRunner'`, from `@blazetrails/activesupport/dist/testing/autorun.js`.
- On vitest 5.1.2 the suite passes except one test: `test/assets/rfc-actions-drive.test.js:23`, `vi.spyOn(window, "confirm")` raises `vi.spyOn() can only spy on a function. Received undefined.`

The bump to the release after 0.1.0-alpha0.17 is red until both are handled.

## Acceptance criteria

- [ ] `package.json` is on vitest 5, in or before the bump to the first release that requires it.
- [ ] `test/assets/rfc-actions-drive.test.js` passes on it.
- [ ] `pnpm test` is green with the bumped `@blazetrails/*` versions.
