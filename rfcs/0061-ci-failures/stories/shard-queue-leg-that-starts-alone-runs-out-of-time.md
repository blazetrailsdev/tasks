---
title: "A shard queue leg that starts alone claims most of the lane and runs out of time"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Active Record SQLite Tests (2)` ran out of its 20 minutes in trails run 53304481108 (2027-01-02) while
its tests still passed. It started at 13:46:23. Legs 3 and 1 waited for a runner until 13:53:02 and
13:55:43, and both finished in 10 to 12 minutes. Leg 2 alone had claimed batches 1, 3, 4 and 5 of 6.

`scripts/ci/ar-shard-queue.mts` lets any leg that is free claim the next batch, and no claim looks at the
leg's own time. When runners are short, the first leg to start takes most of the queue and can pass
its limit, while a leg that starts later finds little to do. In the run before, when all three started
together, each took 10 to 11 minutes. A re-run replays the same claims, so it repeats the long leg.

## Acceptance criteria

- A leg that starts well before its siblings does not claim a batch it cannot finish within its job's time limit.
- Every batch is still run by some leg, and a batch no leg ran fails the lane.
- A test in `scripts/ci/ar-shard-claims.test.mjs` covers a leg that starts alone.
