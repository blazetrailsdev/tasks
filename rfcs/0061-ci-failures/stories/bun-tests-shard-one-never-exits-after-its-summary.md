---
title: "bun-tests-shard-one-never-exits-after-its-summary"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

"Bun Tests (non-blocking) (1)" (`.github/workflows/ci.yml:1398-1424`) hit its
30-minute limit in all four attempts inspected (1, 2, 4 and 5) of the release CI run on
trails#12174: <https://github.com/blazetrailsdev/trails/actions/runs/53179877854>. The tests are not slow. In each attempt vitest prints its
summary, `283 passed | 5 skipped (288)`, and then the process never exits:

| Attempt | Job          | Summary printed | Canceled |
| ------- | ------------ | --------------- | -------- |
| 1       | 164681180391 | 18:34:33        | 18:57:13 |
| 2       | 164700054157 | 19:22:28        | 19:44:12 |
| 4       | 164713580547 | 19:57:33        | 20:21:17 |
| 5       | 164734350199 | 20:52:11        | 21:15:58 |

Each time the runner then terminates the same three orphans: two `bun`
processes and one `tsc`. A `tsc` child that outlives the tests is the likely
cause, not yet proven. TypeScript 7's sync API spawns `tsc` / `tsgo`, and
`bun-trails-build-typecheck-sync-rpc-handle-fd` (RFC 0357) records that its
`SyncRpcChannel` constructor throws under Bun on `stdout._handle.fd`, which
would leave the spawned child without an owner. That link is a guess to check.

## Findings

`packages/activerecord/test/cases/models-dump.trails.test.ts` starts the surviving `tsc`. Its last
test calls `generateManifest`, which parses with `tsApi()`, TypeScript 7's sync API, and nothing
closed that API. Run alone under Bun 1.4.5 the file passes, and vitest then logs
`Timeout terminating forks worker` for it. The killed worker leaves `tsc --api` with parent 1 and
vitest never exits (stopped after 75 s). Closing the API in an `afterAll`, as
`packages/activerecord/scripts/materialize-model-declares.test.ts` does, lets the same command exit
in 15 s. The `stdout._handle.fd` error is not involved: the patched `typescript` uses FIFOs under Bun.

## Acceptance criteria

- The test file in shard 1 that starts the surviving `tsc` is named here, with
  the reason the child is not closed.
- Shard 1 of Bun Tests exits by itself after the vitest summary, without a
  longer timeout and without killing the process from the workflow.
