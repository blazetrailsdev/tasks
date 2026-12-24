---
title: "Seven days of stats rows written from the artifact, checked against the logs"
status: blocked
updated: 2026-12-24
rfc: "0000-parity-one-stack"
cluster: stats
packages: [parity]
deps:
  - stats-sync-reads-parity-stats-artifact
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: "the soak window: 7 days and 50 main commits synced after stats-sync-reads-parity-stats-artifact is deployed on trailmap"
closed-reason: null
---

## Context

Once trailmap reads `parity-stats.v1.json`, the log text stops being the source for new commits.
That has to be seen working on the live database before the full CI job may change, because a commit
whose rows are missed is not always retried.

This story writes no code, so no worker can finish it early and no PR closes it. It is created
`blocked`, because its dependency is met when the reader merges, and the window only starts when the
reader is deployed.

The operator runs it, or asks a session to. When the window has passed, `tasks status-set
stats-artifact-soak-before-the-ci-job-changes ready` releases it. When every criterion holds, `tasks
close` ends it with a reason that starts `SOAK PASSED:` and gives the numbers. A closed story satisfies
the dependency of `full-ci-job-runs-parity-comparison`, so it must not be closed for any other reason. If
a criterion fails, it stays blocked on the story that fixes the cause, and the window starts again.

## Acceptance criteria

- [ ] At least seven days and 50 `main` commits have been synced since the artifact reader was deployed.
- [ ] Every one of those commits whose full job succeeded was read from the artifact. None fell back to its log.
- [ ] For each of them, parsing its log with the log parsers gives the same rows as the artifact did, in `test_compare_stats`, `api_compare_stats`, `api_compare_privates_stats`, `api_calls_stats` and `api_call_args_stats`. Any difference is explained and has a story.
- [ ] No table's rows per commit fell compared with the seven days before.

## Verification

Read the live database read-only (`file:<path>?mode=ro`), or a copy of it. Never open it for writing.
