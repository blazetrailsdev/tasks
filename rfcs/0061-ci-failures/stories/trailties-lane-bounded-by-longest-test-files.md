---
title: "Cut the longest trailties test files, which set the Trailties Tests lane time"
status: closed
updated: 2026-12-30
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12058
claim: "2026-12-30T02:15:31Z"
assignee: "trailties-lane-bounded-by-longest-test-files"
blocked-by: null
closed-reason: "Operator decision: trails#12058 closed unmerged. It forked each isolated test with fork(2) through Node's experimental node:ffi. configuration.test.ts fell 33.2% on the same CI runner (1015.5s to 678.5s over four runners, run 52698523204), but CI as a whole did not get significantly faster: Trailties runner time was 55.5 min in one full run against 56 to 67 on main, and Playground Smoke, Unit Tests (2) and the PostgreSQL jobs take as long as the slowest Trailties leg. The gain does not justify depending on an experimental Node feature and on V8 and libuv internals. trails#12044 shipped the earlier part (configuration.test.ts concurrency, engine-scaffold-typecheck split) and stays. Do not retry forking without new evidence."
---

## Context

The `Trailties Tests` lane is bounded by its longest single files, not by how files are split. trails#11986 put the numbered legs on the shared work queue and measured three runs (52349239340, attempts 1 to 3): the slowest leg had a median of 11.4 min against 9.4 for the static split (three main pushes after trails#11978), and in every run it held one batch of 3 long files and nothing else. The queue was reverted.

Median times over 12 green main pushes (2026-12-28):

- `packages/trailties/test/application/configuration.test.ts` 488s (633s on a slow runner)
- `packages/trailties/test/application/rake/multi-dbs.test.ts` 352s
- `packages/trailties/test/generators/engine-scaffold-typecheck.trails.test.ts` 350s
- `packages/trailties/test/application/rake/dbs.test.ts` 315s
- `packages/trailties/test/application/rake/migrations.test.ts` 241s

`trailties-configuration-test-runtime-headroom` (trails#10729) cut the first one once already. `rebalance-trailties-lane-after-isolation-dist` (draft, RFC 0357) describes a matrix layout that no longer exists.

### Progress in trails#12044

The first describe of `configuration.test.ts` (197 tests) now runs concurrently, as Rails' `Isolation` does (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/isolation.rb:11-15`), and three tests of `engine-scaffold-typecheck.trails.test.ts` moved to `engine-build.trails.test.ts`. Three runs (52642111662, 52648442354, 52651235810):

- `configuration.test.ts`: 291s, 409s and 300s, against a median of 488s.
- Slowest numbered leg: 10.8, 10.7 and 9.7 min, against 11.9, 11.1, 10.4, 9.5, 10.5 and 10.3 on main. Other long files now set it: `scaffold-generator.test.ts`, `multi-dbs.test.ts`, `scaffold-controller-generator.test.ts`, `rake/migrations.test.ts`.

What is left is the shared per-test cost, which did not change. Each isolated test starts a Node process (`packages/trailties/test/support/isolation/child/runner.mjs`, `hooks.mjs`) where MRI forks one that already holds the framework. Measured locally with `ISOLATION_DIST=1` and a warm compile cache:

- a test that only builds an `Application`: 1.75s wall, 2.6s CPU, 2,327 modules;
- a test that boots a generated app: 2.2s wall, 3.5s CPU, 2,514 modules, 25 of them TypeScript;
- about 0.45s of the wall time is setup files (746 modules) and about 0.8s the test file and the framework;
- in a CPU profile, Node's own module loader is the largest group, about a fifth of the samples, then `ruby-compat`.

## Acceptance criteria

- Profile `configuration.test.ts` and record where a test's time goes (app build, boot, subprocess start).
- Its CI time falls by at least a third, by making the shared per-test cost cheaper. Test names and the Rails file layout stay as they are.
- `engine-scaffold-typecheck.trails.test.ts`, which has no Rails counterpart, is reduced or split.
- The PR records the lane's slowest numbered leg before and after, over at least three runs a side.
- `rebalance-trailties-lane-after-isolation-dist` is closed or rescoped to match.
