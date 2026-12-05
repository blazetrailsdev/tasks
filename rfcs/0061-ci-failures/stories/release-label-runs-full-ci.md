---
title: "A release PR runs every CI suite and gates the merge on it"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/ci.yml:31-32` already has a `release` label. Today it only
turns on the Website build (`ci.yml:322`). Its comment reserves the label for
other "release-only suites".

Several suites run only in the weekly sweep, the nightly run or
`workflow_dispatch`:

- `run-sqlite-mem` (the `ARCONN=sqlite3_mem` AR suite)
- `run-mysql-prepared` (the `MYSQL_PREPARED_STATEMENTS` AR suite; weekly or
  manual only)
- `run-bun`
- `run-vite-bundle`
- `run-db-adapters`

A release PR can only get them by adding each label one at a time.

That leaves long gaps in coverage. As of 2026-12-04, the MariaDB
prepared-statements suite had last passed on 2026-11-16. It was cancelled in
the 2026-11-30 weekly sweep when Generated App Tests failed, and the
2026-11-23 weekly sweep never ran. A release could have shipped in that gap.

## Acceptance criteria

- The `changes` job in `ci.yml` treats a PR as a release when its diff against
  the base changes the `"version"` field of `packages/trails/package.json`.
  Only `pnpm release:version` (`scripts/release/version.mts`) writes that field.
  No label is needed: the agent opens the release PR by hand, so a label would
  be one more step that can be forgotten. The PR title is not used either.
- On a release PR, the `changes` job turns on every suite the
  `schedule|workflow_dispatch` branch turns on (`ci.yml:333`), plus the Website
  build.
- The `release` label stays as a manual way to do the same on any PR.
- The suites a release PR turns on are added to the `ci` aggregator's
  `needs:`, as `run-sqlite-mem` and `run-mysql-prepared` already are, so a
  release cannot merge while one is red. Bun Tests stays non-blocking.
- The label comment at the top of `ci.yml` and `docs/releasing.md` step 1
  describe how a release PR is detected and what it runs.
