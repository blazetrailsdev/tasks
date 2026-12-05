---
title: "The release label runs every CI suite and gates the merge on it"
status: draft
updated: 2026-12-05
rfc: "0061-ci-failures"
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

- On a PR with the `release` label, the `changes` job in `ci.yml` turns on
  every suite the `schedule|workflow_dispatch` branch turns on (`ci.yml:333`),
  in addition to the Website build.
- The suites the label turns on are added to the `ci` aggregator's `needs:`, as
  `run-sqlite-mem` and `run-mysql-prepared` already are, so a release cannot
  merge while one is red. Bun Tests stays non-blocking.
- The `release` line in the label comment at the top of `ci.yml` describes what
  the label now does.
- `docs/releasing.md` step 1 says to add the `release` label to the release PR,
  and `pnpm release:version` adds it if it opens the PR itself.
