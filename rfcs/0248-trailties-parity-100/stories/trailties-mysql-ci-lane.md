---
title: "trailties-mysql-ci-lane"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11740
claim: "2026-12-23T02:24:31Z"
assignee: "isolated-engine-route-helpers-scoped-to-namespace"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/application/test-runner.test.ts`, "parallel testing when schema is not up to
date" (`vendor/rails/v8.1.4.1/railties/test/application/test_runner_test.rb:889`) runs only with
`ARCONN=mysql2`. No job in `.github/workflows/ci.yml` runs trailties against MySQL or MariaDB: the
`trailties-tests` job has no database service, and `trailties-postgres-tests` is PostgreSQL. The test
passes locally against `mariadb:11` with `ARCONN=mysql2 MYSQL_HOST=127.0.0.1` and an empty root
password on port 3306 (`useMysql2` in `packages/trailties/test/support/isolation/abstract-unit.ts`
connects as `root` and sets no port).

`trailties-postgres-tests` and its `run-trailties-postgres` label in `scripts/ci/plan.mjs` are the
model for a lane that runs nightly and on request.

## Acceptance criteria

- [ ] A CI lane runs the `ARCONN=mysql2` trailties tests against MariaDB.
- [ ] "parallel testing when schema is not up to date" is reported as passed, not skipped, there.
