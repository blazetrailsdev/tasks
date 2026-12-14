---
title: "relation-built-on-a-cold-schema-bakes-unqualified-order-and-uncast-binds"
status: draft
updated: 2026-12-02
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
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

Found while fixing `load-async-skips-schema-load-and-deferred-predicate-drain`
(measured on PostgreSQL, 2026-12-01). A relation BUILT while its model's schema
is cold bakes the cold answer into its clauses, and the foreground
`ensureSchemaLoaded` in `Relation#execQueries`
(`packages/activerecord/lib/relation.ts`) runs too late to repair them.

Reproduction: `await Post.resetColumnInformation()`, then
`Post.connectionPool().schemaCache.clearDataSourceCacheBang("posts")`, then
`await Post.where({ author_id: "1" }).order({ id: "asc" })`.

- Warm: `... WHERE "posts"."author_id" = $1 ORDER BY "posts"."id" ASC`, bind `1`.
- Cold: `... WHERE "posts"."author_id" = $1 ORDER BY "id" ASC`, bind `"1"`.

The order column is unqualified because `arel_column`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/query_methods.rb:1991-2010`)
takes its `model.columns_hash.key?(field)` arm only when the columns are known;
trails' `arelColumn` (`packages/activerecord/lib/relation/query-methods.ts`)
reads a cold `columnsHash` and falls through. The bind is uncast because the
predicate builder resolved the attribute type against the cold schema. In Rails
`columns_hash` loads the schema in line, so neither can happen. An unqualified
`"id"` is ambiguous as soon as the relation joins.

This is the same for a foreground load and for `loadAsync`; it is not specific
to scheduling. A booted app warms the cache (packages/activerecord/CLAUDE.md
§ "Schema reflection peeks at a warm cache"), so the exposure is the test env
and any pool that stayed cold.

## Acceptance criteria

- A failing test first: the reproduction above, asserting the cold relation's
  SQL and binds equal the warm relation's.
- Decide the shape with the operator before building: the builders are
  synchronous and cannot await the reflection, so the options are a deferred
  node resolved on the way to SQL (as `DeferredIdsIn` is) or a raise on a cold
  build. Record the decision in the story.
- The cold relation emits the warm SQL and binds, or raises, per that decision.
