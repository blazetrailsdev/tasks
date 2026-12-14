---
title: "actiontext-system-test-logs-foreign-key-constraint-failed"
status: draft
updated: 2026-12-11
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["actiontext"]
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

On trails#11293 (run 48336242578 attempt 1, job 148418590609, System Tests (chromium)) the dev server logged this as `packages/actiontext/test/system/rich-text-editor.system.test.ts` ("attaches and uploads image file") was finishing. The test passed.

```text
[vite] Internal server error: SQLite3::ConstraintException: FOREIGN KEY constraint failed
    at rbSqlite3Raise (packages/sqlite3/lib/errors.ts:188:21)
    at Statement.step (packages/sqlite3/lib/statement.ts:235:7)
    at Statement.each (packages/sqlite3/lib/statement.ts:154:24)
    at rbBlockCall (packages/ruby-compat/lib/enumerable.ts:88:34)
    at enumToA (packages/ruby-compat/lib/enumerable.ts:141:10)
    at Statement.toA (packages/ruby-compat/lib/enumerable.ts:1477:12)
    at SQLite3Adapter.performQuery (packages/activerecord/lib/connection-adapters/sqlite3/database-statements.ts:232:76)
    at run (packages/activerecord/lib/connection-adapters/abstract-adapter.ts:1702:18)
    at SQLite3Adapter.log (packages/activerecord/lib/connection-adapters/abstract-adapter.ts:1838:14)
```

The trace stops at the adapter, so the statement and the request are not identified. `gh run view --job` returns a later attempt's log; read this one with `gh api --allow-escape-sequences repos/blazetrailsdev/trails/actions/jobs/148418590609/logs`.

It did not cause the gallery timeout in the same job (trails#11364): the gallery test clicked "Update Post" about 17s before this was logged, in another test file, and that timeout reproduces from slow uploads alone.

Unproven hypothesis: the test ends once the `representations/redirect` `<img>` is in the DOM, without waiting for that request. `VariantWithRecord#createOrFindRecord` (`packages/activestorage/lib/app/models/active-storage/variant-with-record.ts:106-118`) may then insert a variant record or attachment after the fixture transaction has rolled the blob back. In runs 48883602243 and 48844418392, `Cannot expire connection` was logged at the same point of the same test, with `createOrFindRecord` in its trace. That error is `system-tests-log-cannot-expire-connection-from-rackup-thread` and may share this cause.

## Acceptance criteria

- The request and statement that raise the foreign-key error are identified, and the hypothesis above is confirmed or ruled out.
- The cause is fixed in the port, or in the system test teardown if a request outlives the fixture transaction, with test names and assertions unchanged.
- If the cause is shared with `system-tests-log-cannot-expire-connection-from-rackup-thread`, both are resolved together.
