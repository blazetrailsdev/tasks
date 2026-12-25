---
title: "Pages path filter misses files its build compiles"
status: in-progress
updated: 2026-12-25
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11847
claim: "2026-12-25T10:14:41Z"
assignee: "base-bundle-budget-measures-static-closure"
blocked-by: null
closed-reason: null
---

## Context

The `Pages` workflow runs on a push to `main` only for the `paths` in `.github/workflows/pages.yml` (lines 3-14). Its `Build site` job runs `playground:build` (`packages/website/package.json:15`), which starts with a repo-wide `tsc --build tsconfig.json`. That compiles files the filter does not list, such as `scripts/parity-standalone/fixture/parity.config.ts`.

So a type error outside the filter reds `Build site`, and the PR that fixes it does not re-run it. That happened on trails#11834: the fix touched only `scripts/parity-standalone/`, its merge a6950f0c1e started `CI` but not `Pages`, and `Build site` stayed red on `main` until a manual dispatch (run 51709168089).

## Acceptance criteria

- [ ] The files `playground:build` compiles and the workflow's `paths` agree: either the build compiles only the projects the site needs, or the filter covers every file it compiles.
- [ ] A merge that fixes a `Build site` compile error triggers `Build site`.
- [ ] A check fails if the two drift apart again.
