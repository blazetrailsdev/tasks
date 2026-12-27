---
title: "Rebalance the lint shards so Lint (rest) stops running out of heap"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

`Lint (rest)` ran out of heap on `main` at 8d79e238a1 (run 51853298647, job 160315161141): `FATAL ERROR: Ineffective mark-compacts near heap limit`, exit 134, with 10162 MB live against `--max-old-space-size=10240`. No lint error was reported; the process died before it finished.

The shards are unbalanced. Times on three consecutive `main` runs on 2026-12-25:

| Run         | `rest`       | `rest-a` | `rest-b` |
| ----------- | ------------ | -------- | -------- |
| 51849527790 | 18:00        | 1:51     | 1:44     |
| 51852075071 | 20:04        | 2:01     | 2:21     |
| 51853298647 | OOM at 25:42 | 1:42     | 2:18     |

`scripts/ci/lint-shard-paths.sh` picks each shard's paths, `LINT_ALL_SHARDS` in `scripts/ci/plan.mjs` lists the shards, and `rest` takes every package no other shard names. So every new package lands in `rest`. trails#10765 split the job for the same reason, and `rest` has grown back to the limit since.

`full-lint-heap-footprint-grows-with-the-tree` (RFC 0332) is about the single-process `pnpm lint`. This story is about the CI shards.

Repo tooling with no Rails counterpart, not a Rails deviation.

## Acceptance criteria

- No lint shard's peak live heap comes near the cap on a full (`__ALL__`) run. The PR records each shard's peak and time before and after.
- A package added later is linted without editing a list, and does not always go to the same shard.
- The shards together cover exactly the files they cover today, and no rule is dropped or narrowed.
- The heap cap is not raised to get there.
- On a PR, one shard still lints the changed files alone.
