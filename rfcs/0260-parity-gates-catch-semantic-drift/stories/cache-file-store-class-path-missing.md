---
title: "cache-file-store-class-path-missing"
status: done
updated: 2026-11-29
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10898
claim: "2026-11-29T13:32:54Z"
assignee: "cache-file-store-class-path-missing"
blocked-by: null
closed-reason: null
---

## Context

`rbModName(FileStore)` answers `"FileStore"`, not `"ActiveSupport::Cache::FileStore"`:
`packages/activesupport/lib/constants.generated.ts` has a row for `MemoryStore`
(`:122`) but none for `FileStore`, though `packages/activesupport/lib/cache/file-store.ts:297`
seats `ActiveSupport.Cache.FileStore`. Rails' instrumentation payload is
`self.class.name` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/cache.rb`, `instrument`),
asserted as `@cache.class.name` in
`vendor/rails/v8.0.5.2/activesupport/test/cache/behaviors/cache_instrumentation_behavior.rb:34`.
`pnpm parity:class-paths` on main (2026-11-28) does not add the row.

## Acceptance criteria

- [ ] `pnpm parity:class-paths` emits `ActiveSupport::Cache::FileStore` (and any sibling cache store it misses).
- [ ] `rbModName(FileStore) === "ActiveSupport::Cache::FileStore"`.
