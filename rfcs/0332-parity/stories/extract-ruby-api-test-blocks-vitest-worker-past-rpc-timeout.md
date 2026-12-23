---
title: "extract-ruby-api.test.ts blocks the vitest worker past its RPC timeout"
status: draft
updated: 2026-12-23
rfc: "0332-parity"
cluster: null
packages: []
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

`packages/parity/test/api-compare/extract-ruby-api.test.ts` starts one `ruby` process per `extract` call with
`execFileSync` (for example `:55`, `:158`, `:406`). The calls are synchronous, so the vitest worker's event loop
is never free while the file runs. Where the file takes over 60s, every test passes and the run still exits 1:

    Error: [vitest-worker]: Timeout calling "onTaskUpdate"
    Tests  242 passed (242)
    Errors  1 error

Measured locally at a load average near 17, run alone: 65.5s of test time on trails `05d8687a05` (237 tests),
73.5s with the tests trails#11732 added. The `Unit Tests` CI job passed on trails#11732, so this is only seen
on a slow or loaded machine so far, and it grows with each test that starts another `ruby`.

## Acceptance criteria

- The file's Ruby calls no longer block the worker for the whole run: they are awaited, or cases share a
  `ruby` process.
- `pnpm vitest run packages/parity/test/api-compare/extract-ruby-api.test.ts` exits 0 where its test time
  exceeds 60s, with every test name and assertion kept.
