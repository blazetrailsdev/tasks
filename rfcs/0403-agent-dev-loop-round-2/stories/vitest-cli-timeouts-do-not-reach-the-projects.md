---
title: "Vitest: --test-timeout in ci.yml does not reach the projects, and a slow trails-tsc hook keeps the 10s default"
status: in-progress
updated: 2026-12-24
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11815
claim: "2026-12-24T18:45:37Z"
assignee: "tasks-ingest-to-refuses-a-commit-ahead-of-the-checkout"
blocked-by: null
closed-reason: null
---

## Context

Not a Rails deviation: Vitest and CI config.

`--test-timeout` and `--hook-timeout` on the command line do not reach the projects in `vitest.config.ts`, which do not inherit root options. Seen on trails#11782 with Vitest 5.1.2:

- `pnpm vitest run packages/trails-tsc --coverage --test-timeout=60000` failed `packages/trails-tsc/test/build-views.test.ts:269` and `:1441` with "Test timed out in 30000ms", the project's own `testTimeout`.
- With `--hook-timeout=60000`, the `beforeAll` at `packages/trails-tsc/test/plugins/openapi-formats.test.ts:55` still failed with "Hook timed out in 10000ms", Vitest's default.

So `--test-timeout=60000` has no effect in the trails-tsc commands at `.github/workflows/ci.yml:1562` and `:1615`, and probably none in the activerecord-cli one at `:1517` (not run). The comments above them say it absorbs slow compiles.

That `beforeAll` loads jbuilder and builds a fixture app. On a loaded machine it timed out in most local runs, in `runtime` and, before trails#11782, in `other`, and skipped all 11 tests in its file. The file's `describe` has a 60s test timeout; the hook has none. A hook in `openapi-check.test.ts` hit the same 10s limit once. CI's `trails-tsc Tests` job passed on trails#11782.

## Acceptance criteria

- [ ] The three CI commands get the timeout their comments promise, or drop the flag and the claim.
- [ ] The `openapi-formats.test.ts` `beforeAll` has a time limit that matches its `describe`, set on the hook or in the project.
- [ ] No test is renamed, skipped or otherwise changed.
