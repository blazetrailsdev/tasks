---
title: "trailties-lane-uses-the-shard-queue"
status: in-progress
updated: 2026-12-28
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11986
claim: "2026-12-28T16:32:56Z"
assignee: "trailties-lane-uses-the-shard-queue"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/ci.yml` job `trailties-tests` splits legs 1-6 statically:
`pnpm vitest run packages/trailties packages/thor --shard=N/6` through
`scripts/ci/duration-sequencer.ts`, weighed by the `trailties` table of
`scripts/ci/ar-shard-durations.json`. The Active Record lanes share a work
queue instead (`scripts/ci/ar-shard-queue.mts`).

Over 14 green main pushes (2026-12-28 and before) the slowest numbered leg's
job had a median of 11.4 min (7.9-13.5), against a mean leg of 8.2 min.
`packages/trailties/test/application/configuration.test.ts` alone has a median
of 488s, a floor under whichever leg runs it.

The queue awaits one batch before it claims the next, so a leg idles workers
until a batch's longest file ends. This lane has several files over 200s.

Prior art: `trailties-shard-3-doubled-after-shard-table-refresh` (trails#11343),
`trailties-tests-shard-headroom` (closed).

## Acceptance criteria

- `.github/workflows/shard-durations.yml` refreshes the table monthly.
- The numbered legs run through the queue and are measured over at least three
  CI runs against recent main runs: slowest numbered leg, average leg, total
  runner minutes, whole lane.
- The queue ships only if the slowest numbered leg's median is at least 1
  minute better. Otherwise it is reverted, and the numbers are in the PR body.
