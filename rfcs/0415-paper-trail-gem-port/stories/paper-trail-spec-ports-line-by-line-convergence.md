---
title: "Read the paper_trail spec ports against the gem line by line and converge the drift the gates miss"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11818
claim: "2026-12-24T19:22:02Z"
assignee: "paper-trail-spec-ports-line-by-line-convergence"
blocked-by: null
closed-reason: null
---

## Context

trails#11779 ported paper_trail 17.0.1's specs into `packages/paper-trail/test/`. The gates cover them by name and assertion kind (446/446), but the reviewer noted on every pass that the spec ports were not compared line by line with the gem, apart from the shared query examples.

That comparison found drift the gates had passed:

- `packages/paper-trail/test/support/shared-examples/queries.ts` had four `saveBang()` calls that `vendor/paper-trail/v17.0.1/spec/support/shared_examples/queries.rb:67,193,275` does not have.
- `packages/paper-trail/test/dummy-app/app/models/song.ts` used float division where `spec/dummy_app/app/models/song.rb:13` divides Integers.

Both were fixed in that PR. The remaining 64 ported test files, about 5,700 lines, have not had the comparison. No specific defect is known in them.

## Acceptance criteria

- Every `packages/paper-trail/test/**/*.test.ts` that has a counterpart under `vendor/paper-trail/v17.0.1/spec/` is read against it, example by example: setup, calls in order, expected values and assertion count.
- Every difference that TypeScript does not force is converged on the gem's spec, with test names unchanged. If a converged test then fails, the implementation is fixed, not the test.
- The PR body lists the files read and the differences found in each.
- The converged files pass on SQLite, PostgreSQL and MariaDB, and `pnpm parity:test` stays at 446/446 for `paper-trail`.
