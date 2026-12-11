---
title: "trailties-shard-3-doubled-after-shard-table-refresh"
status: draft
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Trailties Tests (3)`'s vitest step (`pnpm vitest run packages/trailties packages/thor --shard …`) went from a 4.7 min median to 8.3–13.6 min on main, starting with fc1f317665 (2026-12-07 18:22, "ci: refresh AR shard duration table", #11237). Every main push before it in that day ran 4.6–5.6 min; every one after ran 8.3–13.6. Daily medians: 12-07 5.4, 12-08 9.1, 12-09 10.1, 12-10 9.2. Other Trailties shards did not move the same way, so this is likely shard assignment (`scripts/ci/ar-shard-durations.json` / `scripts/ci/duration-sequencer.ts`) putting heavy trailties files in shard 3, or a slow test that landed alongside it.

## Acceptance criteria

- Identify whether #11237's table refresh or another change moved the time into shard 3; name the files that now dominate the shard, with their durations.
- Rebalance so every Trailties shard is at most ~6 min median, without adding a shard.
- If a single test file got slower, file it (or fix it) with its before/after time.
- The PR body has a per-shard before/after table.
