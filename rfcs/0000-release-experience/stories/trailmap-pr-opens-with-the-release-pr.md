---
title: "trailmap's bump PR opens with the release PR, pinned to an rc snapshot"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: ringo-runner
packages: [scripts]
deps: [ringo-release-red-checks-spawn-an-agent]
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trails (release-branch CI) and ringo (btwebooks `webhook/releases.go`).

## Context

On alpha0.11 trailmap learned about the release only after it was immutable on npm. Operator, 2026-12-11: open trailmap's PR at the same moment as the trails release PR, so both CIs verify against their own setup in parallel. trailmap installs `@blazetrails/*` from npm, so the release PR's commit must be installable before the merge.

## Acceptance criteria

- trails CI on a `release/v*` branch publishes every package as `<v>-rc.<sha7>` under the `rc` dist-tag, with trusted publishing; `alpha` and `latest` are untouched.
- When ringo opens the release PR it opens trailmap's draft bump PR pinned to that rc, with the OpenAPI regen and schema-loss check, and prints `::release-consumer <url>`.
- A new push to the release branch re-pins the bump PR to the new rc.
- The run page shows the trailmap PR's checks beside the release PR's.
