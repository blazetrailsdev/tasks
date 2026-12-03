---
title: "sqlite3: prepare and bind scan a statement's SQL once"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: sqlite-driver
packages: [sqlite3]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11055
claim: "2026-12-03T16:26:45Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

`packages/sqlite3/lib/engine/better-sqlite3.ts` re-reads the SQL text where the
gem asks SQLite, which already parsed it:

- `prepare` (`:267`) runs `statementTail(sql)`
  (`engine/statement-tail.ts:29`) on every prepare to find what
  `sqlite3_prepare_v2` returns as `pzTail`
  (`vendor/sqlite3/v2.7.3/ext/sqlite3/statement.c:70`). Most statements are a
  single statement with no tail.
- `bound` (`:91-98`) runs for every step of a fresh execution. For each
  positional value with no name it calls `bindParameterIndex(sql, "?N")`
  (`engine/bind-parameter-index.ts:5`), which strips literals from the whole
  SQL string again. The gem calls `sqlite3_bind_parameter_index`
  (`statement.c:238`) only for a named key.
- `bindParameterNames(sql)` is computed at prepare (`:85`) and again by
  `bindParameterCount` (`:167`).

On the 2026-12-02 profile (trails `f8fb864232`): `statementTail` 0.85% of busy
CPU and 9 KB per request with its regex matches; `stripLiterals`,
`bindParameterIndex` and `walkBindParameters` about 0.9% and 1.6 KB; the
`bound` closure 0.44%.

## Acceptance criteria

- [ ] A statement's bind-parameter layout (names, and which positions are
      numbered) is computed once at prepare and reused by every `bound` call
      and by `bindParameterCount`.
- [ ] `prepare` does not scan a statement that has no `;` before its end, and
      a statement with a tail still returns the same remainder.
- [ ] The existing bind and multi-statement tests pass unchanged.
- [ ] The PR pastes a microbenchmark of prepare, bind and step for a one-bind
      primary-key select, before and after.

## Verification

`pnpm vitest run packages/sqlite3/test`
