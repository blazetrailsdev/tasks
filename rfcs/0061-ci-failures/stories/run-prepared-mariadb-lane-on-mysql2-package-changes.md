---
title: "Run the prepared-statements MariaDB lane when packages/mysql2 changes"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

A change to the npm `mysql2` driver or to `packages/mysql2` does not run the only lane that exercises prepared statements through Active Record.

- `scripts/ci/plan.mjs`, `"maria-prepared-tests"`: `run` is the nightly, the weekly sweep, a release, or the `run-mysql-prepared` label. It does not read `db_adapter_affected`, which `"maria-tests"` just above it does.
- `DB_ADAPTER_RE` (`scripts/ci/plan.mjs:60`) already matches `packages/mysql2/`.

trails#11692 moved the driver to 3.27.0, whose binary protocol parses MariaDB JSON columns. The unprepared MariaDB lane cannot see that, so main went red on the next scheduled run (red-64c3e5ed, fixed by trails#11709). The label would have caught it, but nothing prompts anyone to add it.

The lane is off the per-PR path for cost (see its comment in `.github/workflows/ci.yml`), so keep the trigger narrow: `packages/mysql2/` rather than all of `DB_ADAPTER_RE`.

## Acceptance criteria

- A PR that changes `packages/mysql2/` (its `package.json` included, so a driver range bump counts) runs `maria-prepared-tests` without a label.
- A PR that touches neither is unchanged: the lane still needs the label, a release or a schedule.
- `scripts/ci/plan.test.mjs` covers both cases, and the lane comment in `ci.yml` states the new trigger.
