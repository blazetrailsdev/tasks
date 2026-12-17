---
title: "ts-plugin formatting-edit test runs near vitest's 5s default timeout"
status: done
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11514
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts:351`, "maps a formatting edit and a code fix below the inserted declarations to the source", runs under vitest's default 5000ms timeout. It took 3.3s on main at df07e02d, about 3.8s locally (with or without trails#11513's `server.deps.inline` setting), and 5.4s on a slower runner. On run 49911117239 it timed out in both `Active Record SQLite Tests (1)` and `Active Record PostgreSQL Tests (1)`. Most of the time goes to building a fresh TypeScript language service (`service()`) and formatting the whole document (`getFormattingEditsForDocument`).

## Acceptance criteria

- The test cannot hit its timeout on runner variance: either it shares one language service across the file's cases, or it gets an explicit timeout that leaves headroom on the slowest runner, the way the `trails-tsc` job runs with `--test-timeout=60000`.
- No assertion is dropped and the test name is unchanged.
