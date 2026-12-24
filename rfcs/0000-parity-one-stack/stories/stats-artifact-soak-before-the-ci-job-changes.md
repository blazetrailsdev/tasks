---
title: "Seven days of stats rows written from the artifact, checked against the logs"
status: ready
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
blocked-by: null
closed-reason: null
---

## Context

Once trailmap reads `parity-stats.v1.json`, the log text stops being the source for new commits.
That has to be seen working on the live database before the full CI job may change, because a commit
whose rows are missed is not always retried.

This story writes no code. Its result is the evidence, posted in the closing reason or in this file.

## Acceptance criteria

- [ ] At least seven days and 50 `main` commits have been synced since the artifact reader was deployed.
- [ ] Every one of those commits whose full job succeeded was read from the artifact. None fell back to its log.
- [ ] For each of them, parsing its log with the log parsers gives the same rows as the artifact did, in `test_compare_stats`, `api_compare_stats`, `api_compare_privates_stats`, `api_calls_stats` and `api_call_args_stats`. Any difference is explained and has a story.
- [ ] No table's rows per commit fell compared with the seven days before.

## Verification

Read the live database read-only (`file:<path>?mode=ro`), or a copy of it. Never open it for writing.
