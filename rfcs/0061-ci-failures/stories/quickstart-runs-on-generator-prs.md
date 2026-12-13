---
title: "Run the Quickstart lane on PRs that touch the generators"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

The `quickstart` lane (`scripts/ci/plan.mjs:442-445`) runs on the weekly and
nightly sweeps, dispatches and releases only, so a PR that breaks the README's
Quickstart merges green. trails#11319 did: it added `@parcel/watcher` to
`packages/trailties/lib/generators/trails/app/templates/package.json.tt` and
listed it in that template's `pnpm-workspace.yaml.tt`, but not in the
`allowBuilds` block `README.md:103` writes over it. `scripts/quickstart/run.sh`
failed with `ERR_PNPM_IGNORED_BUILDS` on `main` until trails#11366. The
2026-12-09 nightly had failed the same lane for another generator drift: the
README's migration block said `Migration.get(8.0)` where the generator wrote
`8.1`.

Its neighbour `generated-app-tests` (`scripts/ci/plan.mjs:431-441`) already has
the PR arm: `c.pr && suitesOptIn(c) && !c.docs && c.is("generators_affected")`.

`scripts/ci/plan.test.mjs:476` ("runs quickstart on a sweep or a release only")
pins the present rule and changes with it.

## Acceptance criteria

- `quickstart` runs on a non-draft PR whose diff sets `generators_affected`,
  by the same arm `generated-app-tests` uses.
- `scripts/ci/plan.test.mjs` covers that arm, and a PR that does not touch the
  generators still skips the lane.
- The sweep and release arms are unchanged.
