---
title: "The release label that CI and docs rely on does not exist"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/plan.mjs:276` turns on the release suites when a PR's labels
include `release`, and `docs/releasing.md` step 1 says "The `release` label
does the same on any other PR". The repository has no label of that name:
`gh pr create --label release` on trails#11722 answered
"could not add label: 'release' not found". So a PR that completes a release
without changing `packages/trails/package.json` cannot ask for the release
suites. trails#11722 was one, and merged without them.

## Acceptance criteria

- Either the `release` label exists in blazetrailsdev/trails and applying it to
  a PR sets `release` in the CI plan, or the label arm is removed from
  `scripts/ci/plan.mjs` and `docs/releasing.md`.
- Any other label `scripts/ci/plan.mjs` reads is checked to exist as well.
