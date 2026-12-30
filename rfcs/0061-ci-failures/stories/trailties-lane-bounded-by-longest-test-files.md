---
title: "Cut the longest trailties test files, which set the Trailties Tests lane time"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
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

## Acceptance criteria

- Profile `configuration.test.ts` and record where a test's time goes (app build, boot, subprocess start).
- Its CI time falls by at least a third, by making the shared per-test cost cheaper. Test names and the Rails file layout stay as they are.
- `engine-scaffold-typecheck.trails.test.ts`, which has no Rails counterpart, is reduced or split.
- The PR records the lane's slowest numbered leg before and after, over at least three runs a side.
- `rebalance-trailties-lane-after-isolation-dist` is closed or rescoped to match.
