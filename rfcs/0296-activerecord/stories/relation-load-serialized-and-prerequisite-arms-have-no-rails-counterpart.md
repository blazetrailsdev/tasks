---
title: "relation-load-serialized-and-prerequisite-arms-have-no-rails-counterpart"
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages: []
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

Split from `relation-load-path-and-references-to-s-invented-arms` in trails#11996. That PR receipts the arms the operator ruled on. `pnpm parity:api:arms:report --package=activerecord --direction=invented --file=relation.ts --top=300` still reports two methods:

- `Relation#loadAsync`: `+try +if +if +loop +if +if +if`
- `Relation#execQueries`: `+if +if +loop`

They come from two steps, both in `packages/activerecord/lib/relation.ts`:

- `loadSerializedAttributes(record)` after `instantiateRecords`, with a loop over the records and `if (loading) await loading`. The call has a `PERMANENT` receipt; the loop and the `if` around it have none.
- The prerequisite step: a cold schema or deferred ids. `loadAsync`'s own check belongs to `load-async-prerequisite-arm-floats-under-the-adapter-lock-and-repeats-the-drain-guard`, and `ensureSchemaLoaded` to `activerecord-converge-schema-load-and-primary-key-convergeable-receipts`. `execQueries`' `if (!this.isScheduled)` before the drain has no owner.

Rails has neither step: `load_async` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1166-1183`) and `exec_queries` (`:1431-1453`) instantiate the records and go on.

Converged shape: `execQueries` is `rows`, `instantiateRecords`, `preloadAssociations`, then the readonly and strict-loading passes. The serialized load happens inside `instantiateRecords` or the coder's own path, and the drain decides by itself whether it is owed.

## Acceptance criteria

- [ ] The report shows no `relation.ts` row for `execQueries`.
- [ ] `loadAsync` reports only arms another open story owns.
- [ ] Serialized attributes with an async coder still read their loaded value after `load` and after `loadAsync`.
