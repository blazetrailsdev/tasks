---
title: "relation-built-on-a-cold-schema-bakes-unqualified-order-and-uncast-binds"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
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

### A cold scope over an integer state column returns the wrong rows

Found in review of trails#11932 (2026-12-27). `state_machines-activerecord` gives an
integer column a type that maps a state name to its position. `create_with_scope`
(`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:1216-1238`)
calls `where(attr => values)`. With one value, `ArrayHandler#call` builds a bind at
once with the cold type, so the state name reaches SQLite uncast and nothing raises.

`packages/state-machines-audit-trail/test/ruby-written-vehicles.trails.test.ts`,
each test run alone with `-t`, against the rows Ruby finds:

| Scope                                   | Cold trails       | Ruby        |
| --------------------------------------- | ----------------- | ----------- |
| `with_insurance_state(uninsured)`       | `[]`              | `[3, 4]`    |
| `with_insurance_state(fully_insured)`   | `[]`              | `[1]`       |
| `with_insurance_state(under_review)`    | `[]`              | `[2, 5]`    |
| `without_insurance_state(under_review)` | `[1, 2, 3, 4, 5]` | `[1, 3, 4]` |

The whole file passes because an earlier test loads the schema.

### Decision

Operator, 2026-12-27: resolve the type later. The clause stays unresolved and the column
type is looked up when the SQL is generated, after the schema has loaded. A cold build
does not raise.

trails#11932 does this for binds and ranges: `deferUntilSchemaLoads`
(`packages/activerecord/lib/relation/predicate-builder/deferred-distinct-pk-in.ts`), with
`Relation#_materializeDeferredDistinctPkPredicates` loading the relation's own model on
every path that runs a query.

### What is left

- The unqualified `order`: `arelColumn` still reads a cold `columnsHash`.
- A type whose `isForceEquality` is true, such as a PostgreSQL array column.
  `PredicateBuilder#build` asks the cold type, so an array value takes the array handler.
- A cold model other than the relation's own, in a subquery or an association condition.
  Its binds are deferred, but only the relation's own model is loaded.

## Acceptance criteria

- A failing test first: the reproduction above, asserting the cold relation's
  SQL and binds equal the warm relation's.
- Decide the shape with the operator before building: the builders are
  synchronous and cannot await the reflection, so the options are a deferred
  node resolved on the way to SQL (as `DeferredIdsIn` is) or a raise on a cold
  build. Record the decision in the story.
- The cold relation emits the warm SQL and binds, or raises, per that decision.
