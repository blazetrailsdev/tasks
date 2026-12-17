---
title: "activerecord-async-load-schema-cache-hit-test"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11525
claim: "2026-12-17T04:31:38Z"
assignee: "activerecord-async-load-schema-cache-hit-test"
blocked-by: null
closed-reason: null
---

## Context

`schema loading doesnt query when schema cache is loaded` (`packages/activerecord/test/cases/schema-loading.test.ts`)
and its pin in `schema-loading.trails.test.ts` landed in trails#11515 calling the sync port
`loadSchema.call(klass)` from `packages/activerecord/lib/model-schema.ts`. They are not skipped, and they do not
reach the async `Base.loadSchema` wrapper (`packages/activerecord/lib/base.ts`), which runs
`loadSchemaFromAdapter` (`packages/activerecord/lib/model-schema.ts:548`). So the second acceptance criterion
of `activerecord-load-schema-skips-connection-on-cache-hit` (un-skip those two tests) is already met and would
not catch a regression in that story's fix: nothing pins the wrapper.

Rails has one `load_schema` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:550-562`),
which reads through the schema cache and connects only on a miss
(`vendor/rails/v8.1.4.1/activerecord/test/cases/schema_loading_test.rb:45-71`). The wrapper leases a
connection and, when the type map is unset, calls `verifyBang` before it reads the cache. On PostgreSQL
that was "10 instead of 0 queries".

Do this in the same PR as `activerecord-load-schema-skips-connection-on-cache-hit`: the test fails on
PostgreSQL until that converges.

## Acceptance criteria

- [ ] `packages/activerecord/test/cases/schema-loading.trails.test.ts` has a test that awaits `Base.loadSchema` on a model whose table is in a loaded schema cache, on a fresh temporary connection pool, inside `assertNoQueries({ includeSchema: true })`.
- [ ] The test fails on PostgreSQL before the wrapper is converged to `model_schema.rb:550-562`, and passes on SQLite, PostgreSQL and MariaDB after.
