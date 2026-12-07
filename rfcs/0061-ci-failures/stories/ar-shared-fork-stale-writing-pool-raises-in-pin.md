---
title: "ar-shared-fork-stale-writing-pool-raises-in-pin"
status: in-progress
updated: 2026-12-06
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11210
claim: "2026-12-06T23:24:20Z"
assignee: "ar-non-isolated-cases-remove-rerun"
blocked-by: null
closed-reason: null
---

## Context

trails#10973 made `teardownTransactionalFixtures` (`packages/activerecord/lib/test-fixtures.ts`) survive a `setupTransactionalFixtures` that raises partway through. It did not find what raises. In `main` CI (for example run 46709348584, Active Record SQLite Tests (1)), every test in DB-free files such as `associations/dependency-halt-and-async-target.trails.test.ts` fails setup with `NotImplementedError`. The likely cause is a pool in `connectionPoolList("writing")` whose adapter does not implement `pinConnectionBang` / `verifyBang`, left behind by an earlier file in the same shared fork. Candidates that ran just before: `connection-adapters/abstract-adapter.unprepared-statement.trails.test.ts`, `support/fake-adapter.trails.test.ts`, `trailties/console-sandbox.trails.test.ts`. The `writingPoolsLeakedSinceBaseline` afterAll in `test/cases/helper.ts` does not catch it, which suggests the pool was swapped in under an existing name. Rails: `activerecord/lib/active_record/test_fixtures.rb` `setup_transactional_fixtures`.

## Acceptance criteria

- Identify the file that leaves the raising writing pool, and restore the pool in that file's teardown.
- `main` runs show no `AR leaked transaction` annotations and no setup `NotImplementedError` in DB-free files.
- Then make the re-entry sweep in `test/support/test-setup-dy.ts` throw instead of rolling back.
