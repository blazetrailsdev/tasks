---
title: "ar-shard-queue-retried-claim-drops-batch"
status: draft
updated: 2026-12-18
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

# AR shard queue: a retried claim POST that already succeeded drops its batch

## Context

`scripts/ci/ar-shard-queue.mts` `request()` retries a POST on a 5xx or network error. If the first `POST refs` for `claim/<i>` actually created the ref, the retry gets 422, `create()` returns false, `claim()` skips the batch, and no leg runs it. CI stays green with files unrun. Reported in review of trails#11551.

## Acceptance criteria

- A claim whose retry returns 422 after an earlier attempt got a 5xx or network error is resolved correctly: the leg checks the ref (or its owner record) and runs the batch if it created it.
- No batch can go unrun while the lane reports green.
