---
title: "Run the bin/setup PostgreSQL lane on PRs that change a generated app's packages"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

The `trailties-postgres-tests` lane (`scripts/ci/plan.mjs:546`) runs on the weekly and nightly schedules or under the `run-trailties-postgres` label, never on an ordinary PR or a push to `main`. `packages/trailties/test/application/bin-setup.test.ts` "bin setup output" runs only there (`it.skipIf(ENV.ARCONN !== "postgresql")`), and it pins the exact package listing of a generated PostgreSQL app.

trails#11991 added `globals` to `packages/trailties/lib/generators/trails/app/templates/package.json.tt:52` and `@blazetrails/pg` through `packages/trailties/lib/generators/database.ts` (`PostgreSQL.trailsPackage`). It merged green, `main` went red on a later scheduled run, and the red named an unrelated commit (trails#12018). trails#12022 corrected the listing. The next change to the generated dependencies will repeat this.

The `rest` half of the lane took 2m48s on trails#12022.

## Acceptance criteria

- A ready PR that changes the files deciding a generated app's packages (`package.json.tt`, `packages/trailties/lib/generators/database.ts`, the `db:system:change` generator) or `bin-setup.test.ts` itself runs `Trailties PostgreSQL Tests (rest)` with no label.
- Other trailties PRs still skip the lane; schedules and the label behave as they do today.
- `scripts/ci/plan.test.mjs` pins both cases.
