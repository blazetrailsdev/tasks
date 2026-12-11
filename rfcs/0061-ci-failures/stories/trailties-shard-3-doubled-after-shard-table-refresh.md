---
title: "trailties-shard-3-doubled-after-shard-table-refresh"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 0
pr: trails#11343
claim: "2026-12-11T01:21:16Z"
assignee: "trailties-shard-3-doubled-after-shard-table-refresh"
blocked-by: null
closed-reason: null
---

## Context

`Trailties Tests (3)` went from ~4.7 min to 8.3–13.6 min on main at fc1f317665 (2026-12-07 18:22). The time matching #11237 is a coincidence. #11237 only touched `scripts/ci/ar-shard-durations.json`, and the Trailties lanes do not set `VITEST_SHARD_DURATIONS`. So `scripts/ci/duration-sequencer.ts` falls back to vitest's stock count-based hash split (ci.yml:1407, `--shard=N/6`). Any file added or removed under `packages/trailties` or `packages/thor` reshuffles which shard a file lands in.

Research:

- Before (run 47885600693, e442e5f47e): shard 3's slowest file was `test/application/rake.test.ts` (265 s). `test/application/test.test.ts` was in shard 6 at 536 s, together with `rake/dbs.test.ts` (375 s).
- After (run 47889895722, fc1f317665): `test.test.ts` moved to shard 3 at 791 s.
- Today (run 48671672440, job 149599318433): shard 3 takes 773 s wall, of which `test.test.ts` alone is 753 s. Vitest runs files in parallel but cannot split one file, so the shard's wall time is that file's time. The shard's other files (`initializers/i18n.test.ts` 162 s, `generators.test.ts` 130 s, `mailer-previews.test.ts` 127 s) fit alongside it.
- `test.test.ts` is 11 tests (1 skipped) of 26–124 s each. Every test calls `buildApp()` and then runs `bin/trails test` in a subprocess. The slowest are "simple successful test" (124 s), "ruby schema migrations" (113 s) and "sql structure migrations" (83 s). The file grew from 536 s to 753 s (+40%) between 2026-12-07 and 2026-12-10 without being edited, so the subprocess boot itself is getting slower.
- Shard 1 has the same shape: `rake/dbs.test.ts` at 449 s of a 461 s wall.

## Acceptance criteria

- Find why one `bin/trails test` subprocess run now takes ~50–120 s. Time `buildApp()`, app boot and `db:test:prepare` separately for "simple successful test", and say which grew between 2026-12-07 and now.
- Fix the slowdown, or file it with that breakdown if it is out of scope.
- Give `test.test.ts` and `rake/dbs.test.ts` their own matrix entries, like `test-runner`, or split each into files of at most ~4 min. Then no hash shard is bounded by one file. Better still, put the Trailties lanes on `DurationSequencer` with a trailties table, so a reshuffle cannot recreate this.
- Every Trailties job is at most ~7 min median on main. The PR body has a per-shard and per-file before/after table.
