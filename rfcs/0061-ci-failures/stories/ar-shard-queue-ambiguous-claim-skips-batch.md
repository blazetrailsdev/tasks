---
title: "ar-shard-queue-ambiguous-claim-skips-batch"
status: in-progress
updated: 2026-12-20
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11628
claim: "2026-12-20T17:20:51Z"
assignee: "ar-shard-queue-ambiguous-claim-skips-batch"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/ar-shard-queue.mts` `request()` / `create()` (found in review of trails#11605): a `POST refs` for `refs/ci-queue/<run>/<job>/claim/<i>` can create the ref but answer with a 5xx, or lose its response. `request()` then retries, the retry gets 422, and `create()` returns false. The leg concludes another leg owns batch i, so no leg runs it, and the lane goes green having skipped those tests.

## Acceptance criteria

- When a claim POST's outcome is unknown (5xx or network error, then 422 on retry), the leg checks for an `owner/<leg>/<i>` ref, or treats the claim as its own, so the batch runs at least once.
- No batch can be silently skipped on a green lane.
