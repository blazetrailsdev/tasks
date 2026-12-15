---
title: "A release branch publishes rc snapshots that trailmap can install"
status: done
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: rc-consumer
packages: [scripts]
deps: [bootstrap-publishes-without-interactive-2fa]
deps-rfc: []
est-loc: 140
priority: null
pr: trails#11462
claim: "2026-12-15T14:09:41Z"
assignee: "trails-release-branch-publishes-rc-snapshots"
blocked-by: null
closed-reason: null
---

**Repo:** trails (`.github/workflows/`, `scripts/release/`).

## Context

On alpha0.11, trailmap's typecheck broke on the new tse compiler (`let _tseQ0;`, implicit any). That was found only after the version was immutable on npm. Operator, 2026-12-11: trailmap is part of the release's smoke test, so its PR runs CI alongside the trails release PR. trailmap installs `@blazetrails/*` from npm, so the release PR's commit must be installable before the merge.

## Acceptance criteria

- A workflow on `release/v*` pushes publishes every package as `<v>-rc.<sha7>` under the `rc` dist-tag, with trusted publishing and `--provenance`. `alpha` and `latest` are untouched.
- It runs only after Bootstrap: a package npm does not have yet cannot use trusted publishing. Bootstrap runs before the release branch is pushed (it already does) and its approvals are the operator's only npm actions.
- It prints the rc version as a job output that ringo reads.
