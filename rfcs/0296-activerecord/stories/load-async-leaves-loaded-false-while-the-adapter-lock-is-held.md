---
title: "load-async-leaves-loaded-false-while-the-adapter-lock-is-held"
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

Found reviewing trails#11996. The operator ruled on 2026-12-28 that `loadAsync` stays synchronous and that its load under the adapter lock is permanent. The ruling does not name this window.

`Relation#loadAsync` (`packages/activerecord/lib/relation.ts`, the `!c.isAsyncEnabled()` arm) sets `_loaded = true` inside the `c.lock.synchronize` block. While another flow holds the adapter lock, it returns with `isLoaded === false`.

Rails runs `return load if !c.async_enabled?` in line (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1168`), so `loaded?` is true on return (`activerecord/test/cases/relation/load_async_test.rb:23`).

Converged shape: `loadAsync` seats the in-flight handle (`_loadResult`) and `_loaded = true` before it returns, and the queued entry settles that handle. Readers already await the handle, so none reads empty rows. The write moved inside the block in trails#8820 because a reader's own load could already be in flight; that case must keep sharing one query.

`load-async-mixed-pool-scheduled-test-needs-a-synchronous-null-executor-load` needs the same result for its fixture setup.

## Acceptance criteria

- [ ] With async disabled and the adapter lock held by another flow, `loadAsync()` leaves `isLoaded` true when it returns, and `records()` still answers the rows.
- [ ] A reader's load already in flight is shared, and a `reset` before the queued load runs still drops its rows.
- [ ] The bullet on this window in `packages/activerecord/CLAUDE.md` is removed.
