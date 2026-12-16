---
title: "autoloaded-namespace-constant-is-the-imported-class"
status: closed
updated: 2026-12-16
rfc: "0369-zeitwerk"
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
closed-reason: "not a trails bug: the class-identity assertion passed; the failing line expected alpha0.8's JS class name as connectionSpecificationName, and alpha0.14 uses the module name as Rails 8.1 does. trailmap#277 updates the test."
---

**Repo:** trails (`packages/zeitwerk` / the trailties autoloader).

## Context

trailmap's bump from 0.1.0-alpha0.8 to 0.1.0-alpha0.14 fails `test/config/stats-sync-database.test.ts`:

```ts
expect(constantize("StatsSync::StatsSyncRecord")).toBe(StatsSyncRecord); // imported from app/models/stats-sync/stats-sync-record.ts
// AssertionError: expected 'StatsSync::StatsSyncRecord' to be 'StatsSyncRecord'
```

On alpha0.14 the constant the autoloader puts at `StatsSync::StatsSyncRecord` is a different class object from the one the module exports. trailmap's `config/initializers/stats-sync-database.ts` connects the constantized class, so subclasses that inherit from the imported class could end up on a different connection. Changes to the autoloader between the two alphas include "bump zeitwerk to 2.8.1" (#11429), and "every boot entry consults the autoload table" (#11376).

## Acceptance criteria

- A trails test shows that for a namespaced model under `app/models/<ns>/`, `constantize("<Ns>::<Model>")` is `===` to the class its module exports, in a booted app and in vitest.
- trailmap's `stats-sync-database` test passes on the alpha that carries the fix.
