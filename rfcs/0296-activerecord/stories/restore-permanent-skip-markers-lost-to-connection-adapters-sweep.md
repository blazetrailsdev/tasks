---
title: "Restore the five PERMANENT-SKIP markers on connection-handler.test.ts's fork tests"
status: draft
updated: 2026-08-28
rfc: "0296-activerecord"
cluster: null
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`bff5f2169` (trails#7183) stripped `PERMANENT-SKIP:` markers from the connection-adapters tests before
`blazetrails/no-freeform-comments` learned to keep them. Five are still missing, on the fork tests at
the end of `packages/activerecord/test/cases/connection-adapters/connection-handler.test.ts:433-441`:
"connection pool per pid", "forked child doesnt mangle parent connection", "forked child recovers from
disconnected parent", "retrieve connection pool copies schema cache from ancestor pool" and "pool from
any process for uses most recent spec". Each is a bare `it.skip(..., () => {})`, so
`packages/parity/lib/test-compare/normalize-skips.ts` reads it as unannotated and would write a guessed
annotation on it.

The other two lost markers no longer matter: the tests in `connection-handlers-multi-db.test.ts` and
`standalone-connection.test.ts` are not skipped any more.

## Acceptance criteria

- [ ] Each of the five skips carries `// PERMANENT-SKIP: Ruby-only — fork`, the text `bff5f2169`
      removed without its path to `unported-files.ts`, which has moved.
- [ ] `pnpm exec eslint --fix` on the file is a no-op afterwards, and no test name changed.
