---
title: "trailties initializers.test child process segfaults (exit -11) intermittently"
status: claimed
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: "2026-12-01T17:52:41Z"
assignee: "ar-shared-fork-leaked-transaction-writers"
blocked-by: null
closed-reason: null
---

## Context

On PR trails#10861 (bcrypt test-only diff), `Trailties Tests (6)` failed:
`packages/trailties/test/commands/initializers.test.ts:40 > Trails::Command::InitializersTest > trails initializers prints out defined initializers invoked by Trails`
with `AssertionError: expected -11 to be 1`. The spawned `bin/trails` child exited with signal 11 (SIGSEGV), which is unrelated to that PR's diff.
Job: <https://github.com/blazetrailsdev/trails/actions/runs/46166620284/job/141045570506>. It passed after a rebase. Rails counterpart: vendor/rails/v8.0.5.2/railties/test/commands/initializers_test.rb.

## Acceptance criteria

- Identify why the child segfaults (native addon such as better-sqlite3 loaded under load, or a worker teardown) and fix it so the test cannot fail that way.
- No skip or retry is added.
