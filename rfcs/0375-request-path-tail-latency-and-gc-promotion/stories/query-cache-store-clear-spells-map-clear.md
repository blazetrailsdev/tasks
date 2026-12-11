---
title: "QueryCache::Store#clear and #check_version spell Rails' @map.clear"
status: blocked
updated: 2026-12-09
rfc: "0375-request-path-tail-latency-and-gc-promotion"
cluster: gc-promotion
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-09T20:50:32Z"
assignee: "query-cache-store-clear-spells-map-clear"
blocked-by: "operator ruling: no Map#clear shape keeps O(1) size/shift without old-space promotion; challenge k6 mix unavailable locally"
closed-reason: null
---

## Context

trails#11274 converged one of the three delete-by-key sites trails#11232 introduced:
`ExecutionContext.clear` is `hashClear(store)` on a prototype-less plain object
(`packages/activesupport/lib/execution-context.ts`). The other two were left on main's shape.
`QueryCache::Store#clear` and `#check_version`
(`packages/activerecord/lib/connection-adapters/abstract/query-cache.ts`) still loop
`for (const key of this._map.keys()) this._map.delete(key)` under `@perf 40% — PERMANENT`, where Rails
is `@map.clear`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_adapters/abstract/query_cache.rb:83-94`).

Why they were left: `Map#clear` on the long-lived old-space Map leaves an obsolete table whose
old-to-new slots keep a finished request's young objects alive (36.41 KB promoted per `/feed` request
against 22.01 KB, `--trace-gc-nvp`, 600 users, local synthetic load). A plain object clears cleanly,
but it was tried in trails#11274 and reverted on review: `size` / `empty?` (`query_cache.rb:48-56`)
became `Object.keys(map).length` on every miss, and `@map.shift` (`:75-79`) became a `for…in` over a
dictionary-mode object, both O(n) (reviewer's figures: evict+insert 14 µs against 1.1 µs at 100
entries, 178 µs against 1.2 µs at 1,000).

Shapes not yet tried: a fresh `Map` on clear is not Rails' `clear` either; ruby-compat's `hashClear`
deleting by key for a `Map` receiver would let both sites spell `hashClear(this._map)` but moves the
workaround into the helper for every `Map` caller; a plain object with a separately held count still
has no O(1) `shift`. If none converges, this needs an operator ruling that the loop is a permanent V8
limit, and the story then closes `PERMANENT:`.

The story `execution-context-and-query-cache-clear-spell-map-clear` also asked for a promoted-bytes
check on the challenge's k6 mix (ceiling 11.7 KB per feed request). trails#11274 could not run it (no
challenge checkout or k6 on the machine) and measured a local `/feed`-only load instead.

## Acceptance criteria

- `Store#clear` and `Store#checkVersion` call what Rails calls (`@map.clear`), with the `@perf` tags
  gone, or the operator rules the loop permanent and the story closes `PERMANENT:`.
- `size`, `empty` and the `compute_if_absent` eviction stay O(1); a miss-path and eviction-path timing
  at 100 and 1,000 entries, before and after, is recorded in the story.
- Promoted bytes per feed request with `--trace-gc-nvp` at 600 users on the challenge mix do not rise
  above 11.7 KB, recorded in the story.
