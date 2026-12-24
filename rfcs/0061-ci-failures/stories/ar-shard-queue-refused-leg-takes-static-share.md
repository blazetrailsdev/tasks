---
title: "AR shard queue: a leg refused partway takes its static share, not every remaining batch"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11820
claim: "2026-12-24T20:14:52Z"
assignee: "ar-shard-queue-refused-leg-takes-static-share"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/ar-shard-queue.mts` (`request`, `create`, `claim`) still treats a `403 Resource not accessible by integration` on a queue ref write as temporary: once a leg has written a ref it retries 5 times, 60s apart, then sets `runAll` and runs every remaining batch itself.

That fallback turned a refusal into a red on main@d4a15d74 (run 51379228544). All three PostgreSQL legs were refused partway through, each waited 4 minutes, and each then ran every remaining batch. `Active Record PostgreSQL Tests (2)` hit `timeout-minutes: 20`.

trails#11784 removed the known cause: queue refs now point at a commit with no workflow files, so a merge that changes `ci.yml` no longer gets them refused. The fallback now covers only a refusal with some other cause, but if one happens it still costs up to the whole lane per leg.

A refused leg can take the static split for what is left (batch `i` where `i % count === index - 1`), as a leg without write permission already does. No batch is dropped: a leg moves past batch `i` only when it is claimed, or when it is refused and `i` belongs to another leg's split, and that leg runs `i` whether it is refused or still claiming. A claim whose POST was ambiguous (5xx or no answer) before the refusal must still run on the leg that sent it.

## Acceptance criteria

- A leg refused partway through runs only its static share of the remaining batches, not all of them, and `runAll` is gone.
- With one, two or all three legs refused at different batches, every batch runs at least once. Show this against a local fake of the git refs API.
- A batch whose claim POST was ambiguous and then refused still runs on that leg.
- The file header describes the new behaviour.
