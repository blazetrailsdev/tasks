---
title: "release.yml's registry check runs before npm serves the new version, and fails a good release"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#10950
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

v0.1.0-alpha0.9's `release.yml` run (blazetrailsdev/trails actions run 48115992056) published every package,
then the `registry` job (`.github/workflows/release.yml`, `scripts/release/registry-check.sh`) failed at
`trails new` / `pnpm install` with `ERR_PNPM_NO_MATCHING_VERSION @blazetrails/trailties@0.1.0-alpha0.9`:
the registry had not yet served the version that had just been published. A re-run of the failed job
later passed. A green release so reads red, and anyone watching the run (ringo's release runner watches
it with `gh run watch --exit-status`) reports the release as failed.

Expected shape: before `trails new`, `registry-check.sh` waits until `npm view @blazetrails/<pkg>@<version>
version` answers for every public package, polling with a bounded timeout (say 10 minutes), and fails
only if a package is still missing at the end.

## Acceptance criteria

- `registry-check.sh` waits, with a bounded timeout, for every public package's new version to be served
  before it installs, and says which package it was still waiting on if it gives up.
