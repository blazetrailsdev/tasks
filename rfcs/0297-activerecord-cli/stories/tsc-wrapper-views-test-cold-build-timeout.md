---
title: "tsc-wrapper-views-test-cold-build-timeout"
status: draft
updated: 2026-12-16
rfc: "0297-activerecord-cli"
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

## Context

`packages/activerecord-cli/test/tsc-wrapper/cli.test.ts:276` ("rebuilds the ts-plugin's viewsDir and reports a helper misuse at the .tse line") runs a cold trails-tsc build in the test body under vitest's default 5s timeout. It took 4014ms in CI job 153856806864 (the red fixed by trails#11514 for the sibling `ts-plugin.test.ts`), so load can push it over.

## Acceptance criteria

- The test cannot time out under CI load: an explicit timeout (e.g. 30s) on it or its describe, matching trails#11514.
- No assertion or test name changes.
