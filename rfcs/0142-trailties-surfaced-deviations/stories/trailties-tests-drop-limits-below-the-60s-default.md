---
title: "Remove explicit trailties test limits below the 60s project default"
status: draft
updated: 2026-12-13
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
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

trails#11387 set the `trailties` Vitest project's `testTimeout` and
`hookTimeout` to 60s (`vitest.config.ts`) and packed the CI lane from 24 jobs
into 9, so more files now share a runner. It removed the explicit 15s and 30s
limits only from tests that boot an app. About 36 explicit limits below the new
default remain, in 22 files under `packages/trailties/test`: `command.trails.test.ts`
(9), `commands/*.test.ts`, `generators/{app-generator,api-app-generator,app-generator-layout.trails}.test.ts`,
`server/{entry-point,serve.trails}.test.ts`, `application.test.ts` and
`trailties/action-mailer-{boot,load}.trails.test.ts`.

They were written to raise Vitest's 5s default. They now lower it, so these
tests are the first to time out on a slow hosted runner. In run 49056303546
`configuration.test.ts` took 1.6x its time in the run before.

Find them with:
`grep -rnE '\}, (15|20|30)_000\);|timeout: 30_000' packages/trailties/test --include=*.test.ts`

## Acceptance criteria

- [ ] No test or describe under `packages/trailties/test` sets a limit below
      60s, unless the limit is what the test asserts
- [ ] No test name or assertion changes
