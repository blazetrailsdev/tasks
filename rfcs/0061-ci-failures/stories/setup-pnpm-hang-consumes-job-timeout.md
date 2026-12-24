---
title: "setup-pnpm can hang for a whole job's timeout"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

Run 50413938042, job 155547862391 ("Active Record PostgreSQL Tests (1)", trails#11566): `./.github/actions/setup-pnpm` ran 23:57:46 to 00:17:29 and was cancelled at the job's 20-minute `timeout-minutes`; every later step was skipped. Found while working scoped-pg-lane-single-shard-timeout (trails#11628), whose premise (scope size) was wrong for that run.

## Acceptance criteria

- The hang inside `.github/actions/setup-pnpm` is identified from the step's log (download, corepack, cache restore).
- The action gets a step-level `timeout-minutes` (or a retry) well under the job timeout, so a hang fails fast with a clear error instead of consuming the job budget.
