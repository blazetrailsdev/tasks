---
title: "AR shard queue sleeps past the job timeout when the API budget runs out"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/ar-shard-claims.mts` `request()` treats a 403 or 429 with `x-ratelimit-remaining: 0` as limited and sleeps until `x-ratelimit-reset`. That can be close to an hour, while the Active Record jobs that use the queue time out at about 20 minutes (`sqlite-tests` in `.github/workflows/ci.yml`). So when `GITHUB_TOKEN`'s 1000 calls an hour for the repository run out, every AR leg sleeps into its timeout instead of taking its static share. A secondary-limit 403 with no `retry-after` waits 60s a try and throws after the fifth, which fails the leg.

Found in review of trails#11986. That PR dropped a plan to add the Trailties lane to the queue, partly because it alone would have added about 115 calls a run. The AR lanes still have the behaviour.

## Acceptance criteria

- When the reset is further off than a leg can afford to wait, the leg goes static the way a refused write does (`refused()`), with the existing rule that an unanswered claim still runs on the leg that sent it. No batch is dropped.
- An exhausted secondary limit falls back the same way instead of failing the leg.
- `scripts/ci/ar-shard-claims.test.mjs` covers both.
- The effect on the calls-per-run figure in the header of `scripts/ci/ar-shard-queue.mts` is stated.
