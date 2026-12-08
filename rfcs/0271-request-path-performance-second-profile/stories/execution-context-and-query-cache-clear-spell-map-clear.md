---
title: "ExecutionContext and QueryCache::Store clear with Map#clear again"
status: in-progress
updated: 2026-12-08
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11274
claim: "2026-12-08T18:38:34Z"
assignee: "execution-context-and-query-cache-clear-spell-map-clear"
blocked-by: null
closed-reason: null
---

## Context

trails#11232 replaced `Map#clear` with a delete-by-key loop in three places:

- `ExecutionContext.clear` (`packages/activesupport/lib/execution-context.ts`). Rails is `store.clear` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/execution_context.rb:43-45`).
- `QueryCache::Store#clear` and `#check_version` (`packages/activerecord/lib/connection-adapters/abstract/query-cache.ts`). Rails is `@map.clear` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_adapters/abstract/query_cache.rb:83-86` and `:89-94`).

On a long-lived old-space Map, V8's `Map#clear` leaves its obsolete hash table in old space. That table's recorded old-to-new slots keep the finished request's young entries alive until the next mark-compact. Each site carries `@perf 40% — PERMANENT`: promoted bytes per feed request, the clears together. That is a deviation from Rails' `clear`, against `conduit-cpu-per-request-below-rails`'s "never by adding a deviation".

## Converged shape

Each site calls `clear()`, as Rails does, with no promotion regression. For example, give the store a fresh Map per request scope, or let the young entries not outlive the clear. Promoted bytes per feed request must not rise above 11.7 KB.

## Acceptance criteria

- All three sites spell Rails' `clear`, and their `@perf` tags are gone.
- Promoted bytes per feed request, before and after, measured with `--trace-gc-nvp` at 600 users.
