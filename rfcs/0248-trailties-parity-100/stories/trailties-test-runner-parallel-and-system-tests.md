---
title: "trailties-test-runner-parallel-and-system-tests"
status: in-progress
updated: 2026-12-22
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11713
claim: "2026-12-22T14:50:30Z"
assignee: "trailties-test-runner-parallel-and-system-tests"
blocked-by: null
closed-reason: null
---

## Context

Split from `trailties-test-runner-reporter-and-rake-gaps-rest`, which ported the non-parallel gaps of `vendor/rails/v8.1.4.1/railties/test/application/test_runner_test.rb` (fail fast, did you mean, root files, flag order, dbconsole). The tests left all need support `trails test` does not have.

Parallelization, `test_runner_test.rb:837-1024`:

- "fail fast in parallel with processes" (`:837`), "run in parallel with processes" (`:869`), "parallel testing when schema is not up to date" (`:889`, needs mysql2), "parallelization is disabled when number of tests is below threshold" (`:907`), "parallel is enabled when PARALLEL WORKERS is set" (`:917`), "parallel is disabled when PARALLEL WORKERS is set to 1" (`:931`), "run in parallel with process worker crash" (`:946`), "run in parallel with threads" (`:964`), "run in parallel with unmarshalable exception" (`:983`), "run in parallel with unknown object" (`:1009`).
- The summary line these read (`Running N tests in parallel using N processes`, `Running N tests in a single process`) is printed by nothing in `packages/trailties/lib/test-unit/vitest-reporter.ts`.
- The process tests go onto vitest's `forks` pool. `Runner.run` (`packages/trailties/lib/test-unit/runner.ts`) is where the vitest arguments are built, and `PARALLEL_WORKERS` would map to the worker count there. Vitest parallelises by file where Rails parallelises by test, so check what each assertion means before porting it.
- A test that truly needs Ruby `fork` semantics needs an operator ruling, then is parked `PERMANENT-SKIP:` citing root CLAUDE.md "Runtime facts Node does not expose" (`fork`). None has been ruled on.

System tests, `test_runner_test.rb:1194-1279`:

- "reset sessions before rollback on system tests" (`:1194`), "reset sessions on failed system test screenshot" (`:1225`), "failed system test screenshot should be taken before other teardown" (`:1253`).
- They assert on session reset and screenshot order, whose trails carriers are in packages/actionpack/CLAUDE.md, "System testing runs on Vitest".

## Acceptance criteria

- [ ] Each test above is ported in `packages/trailties/test/application/test-runner.test.ts` with its Rails name, with the runner or reporter support it needs.
- [ ] A test that cannot be ported has an operator ruling and a `PERMANENT-SKIP:` naming a CLAUDE.md section.
