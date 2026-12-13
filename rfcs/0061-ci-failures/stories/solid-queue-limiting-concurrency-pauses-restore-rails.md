---
title: "solid-queue-limiting-concurrency-pauses-restore-rails"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

trails#11125 (fixing main red @b4b1e87a, MariaDB lane) widened the pauses in
`packages/solid-queue/test/integration/concurrency-controls.test.ts`
"run several jobs over the same record limiting concurrency" from Rails'
A/B 1.5s, C 4s (`vendor/solid_queue/v1.7.2/test/integration/concurrency_controls_test.rb:82-84`)
to A/B 3s, C 8s, by operator ruling on 2026-12-04. #10810 / #10857 previously
widened and restored C. CI got `sCcCsHcH`: H loaded the result after C saved.

Two candidate races (both upstream-shaped):

- A/B finish while D–H are still enqueuing; a `BlockedExecution.release_one`
  (`app/models/solid_queue/blocked_execution.rb:27-35`) misses a blocked row not
  yet committed, so H waits for C's release (maintenance interval is 600s).
- The D–H drain outlasts C's pause.

Locally against MariaDB, D–H enqueue completes ~0.4s after A starts, so the CI
slowness is load. Open question: is trails' `performLater` of a blocked job, or
the release→claim chain (pool `on_idle` → worker poll), materially slower than
Ruby's under load? Measure per-step timings on the CI runner.

## Acceptance criteria

- Root-cause which race fires on CI, and whether the port is slower than Ruby.
- Fix the port-side cause if one exists, and restore the pauses to 1.5 / 1.5 / 4
  per `concurrency_controls_test.rb:82-84`, with the MariaDB lane green.
