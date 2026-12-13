---
title: "Verify nightly Quickstart is green after the @parcel/watcher allowBuilds fix"
status: done
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11366
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

The nightly `Quickstart` job failed on 12-09, 12-10 and 12-12 (GitHub issues #11312, #11339, #11367). Each time it failed with `ERR_PNPM_IGNORED_BUILDS: Ignored build scripts: @parcel/watcher@2.6.0`. #11319 had added `@parcel/watcher` to the generated app. trails#11366 (merged 2026-12-12) then added `"@parcel/watcher": false` to the README Quickstart's `allowBuilds` (`README.md:103`). The generator template already lists it (`packages/trailties/lib/generators/trails/app/templates/pnpm-workspace.yaml.tt:10`).

Every main CI run since then has skipped the Quickstart job, and #11366's own Quickstart check was cancelled. So the fix has not been verified.

## Acceptance criteria

- The next nightly (or a `workflow_dispatch` of CI) runs Quickstart green. Close this story `done` with that run.
- If it is still red, fix the README script or the job so that `pnpm install` in the generated app accepts `@parcel/watcher`'s ignored build.
