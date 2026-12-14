---
title: "relation-load-result-and-deferred-distinct-pk-names-converge"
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

`naming-shape-burn-down-final-ar-actionview-actionpack-rows` took the `invented` rows of activerecord, actionview and actionpack to 0. Six `Relation` declarations still carry `@noRailsEquivalent CONVERGEABLE` receipts. None has a Rails counterpart, and each is read from another file, so none can be TS-private as it stands:

- `Relation#_loadResult` (`packages/activerecord/lib/relation.ts:387`, re-declared on the calculations host at `relation/calculations.ts:167`): the in-flight promise of an async `load`. Read at `relation.ts:426,502,516-538,704-713`, `relation/calculations.ts:509` and `relation/query-methods.ts:1152`, each time beside `isScheduled`. Rails has only `@future_result` and `scheduled?` (`activerecord/lib/active_record/relation.rb:1179-1181`).
- `Relation#_fromLimitedIds` (`relation.ts:395`, re-declared at `relation/query-methods.ts:204`, read at `query-methods.ts:1931`): the ids an eager-loading `from(relation)` subquery was limited to, materialized ahead of `arel`.
- `Relation#_isDeferredDistinctPkSubquery`, `#_buildDeferredDistinctPkInlineSubquery`, `#_materializeDistinctPkIds` (`relation.ts:1078-1120`), called from `relation/predicate-builder/relation-handler.ts:30-34` and `relation.ts:1128-1138`. Rails resolves the limited ids synchronously inside `apply_join_dependency`, through `distinct_relation_for_primary_key` (`activerecord/lib/active_record/relation/finder_methods.rb:458-480`, `connection_adapters/abstract/schema_statements.rb:1432`); trails cannot run that query while building arel, so it materializes the ids before.

`test/cases/relation.trails.test.ts:488-509,733-738` calls `_isDeferredDistinctPkSubquery` directly.

## Acceptance criteria

- [ ] `_loadResult` is folded into Rails' `@future_result` / `scheduled?` state, or made TS-private with its readers going through a Rails-named member.
- [ ] The deferred-distinct-pk trio and `_fromLimitedIds` are folded into the ported `applyJoinDependency` / `distinctRelationForPrimaryKey` path, or made TS-private.
- [ ] No `@noRailsEquivalent CONVERGEABLE` receipt in `relation.ts` or `relation/query-methods.ts` names this story, and `pnpm parity:api:naming-shape --list activerecord` still reports `invented 0`.
