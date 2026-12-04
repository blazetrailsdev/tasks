---
title: "sqlite3: bun, node, libsql and expo engines compute the bind layout once"
status: done
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11070
claim: "2026-12-03T23:11:41Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

trails#11055 made `packages/sqlite3/lib/engine/better-sqlite3.ts` compute a
statement's bind layout once at prepare. It builds the names, plus a map from
each numbered position to its token text, from `bindParameterTokens`, and reuses
both in `bound` and `bindParameterCount`. The other engines still re-scan the
SQL:

- `bun-sqlite.ts`, `node-sqlite.ts`, `libsql.ts` and `expo-sqlite.ts` call
  `bindParameterIndex(sql, …)` (`engine/bind-parameter-index.ts:5`, which runs
  `stripLiterals` over the whole SQL) per bound value.
- They call `bindParameterNames(sql)` again in `bindParameterCount`.

The gem asks SQLite instead: `sqlite3_bind_parameter_index`
(`vendor/sqlite3/v2.7.3/ext/sqlite3/statement.c:238`) and
`sqlite3_bind_parameter_count`.

Zero-padded placeholders: better-sqlite3 names `?01` as `"01"`, which is why
trails#11055 keys numbered values by their token text. Check what each of these
engines does with `?01`.

## Acceptance criteria

- [ ] Each of the four engines computes its bind layout once at prepare. Its
      per-step bind path and `bindParameterCount` call neither
      `bindParameterIndex` nor `bindParameterNames`.
- [ ] `?01` binds to parameter 1 on each engine that runs in CI, with a test
      beside the better-sqlite3 one in `engine-*.trails.test.ts`.
- [ ] The existing engine tests pass unchanged.
