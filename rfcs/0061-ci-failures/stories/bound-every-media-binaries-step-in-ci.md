---
title: "Bound every activestorage-media-binaries step in CI"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#11820
claim: "2026-12-24T20:14:52Z"
assignee: "ar-shard-queue-refused-leg-takes-static-share"
blocked-by: null
closed-reason: null
---

## Context

Follow-up from trails#11789, which bounded only the Chat Tests step.

`.github/actions/activestorage-media-binaries/action.yml` limits each apt call
but not the step: a 300s offline install, then up to three rounds of a 60s
`apt-get update` and a 300s install with 10s sleeps. That is about 23 minutes
after a cache hit and 18 minutes cold, so a slow mirror can use up a whole job.

In `.github/workflows/ci.yml` on `main` (ad2b276f40), `chat-tests` (line 734)
has `timeout-minutes: 10` on the `uses:` step. These jobs have none, with the
job's limit in minutes: `unit-tests` (20), `system-tests` (20), `bun-tests`
(30), `coverage` (25), `sqlite-tests` (20), `sqlite-mem-tests` (20),
`postgres-tests` (20), `activestorage-cloud-tests` (15), `mysql-tests` (20),
`maria-tests` (20), `maria-prepared-tests` (20).

`scripts/ci-suite-coverage.test.ts` already checks that every `setup-pnpm` step
has a limit ("bounds every setup-pnpm step, whose hang would otherwise last
until the job's limit"). The same check fits this action.

## Acceptance criteria

- Every step that uses `./.github/actions/activestorage-media-binaries` has a
  limit of 10 minutes or less, on the step or inside the action.
- The check in `scripts/ci-suite-coverage.test.ts` covers this action too, and
  fails if a new use has no limit.
