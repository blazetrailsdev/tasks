---
title: "pagy: maxPages and limit option reads treat a stored false as set"
status: in-progress
updated: 2026-12-27
rfc: "0283-pagy-kaminari-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11920
claim: "2026-12-27T03:39:25Z"
assignee: "pagy-helper-reads-treat-false-as-set"
blocked-by: null
closed-reason: null
---

## Context

Found next to trails#11892. Ruby reads these pagy options by truthiness, so a stored `false` counts as unset. The ports test only for `null`, so `false` counts as set.

- `vendor/pagy/43.8.9/gem/lib/pagy/deprecated.rb:38` (`if @options[:max_pages] && @last > @options[:max_pages]`) is `packages/pagy/lib/deprecated.ts:53-54`, `maxPages != null && this._last! > maxPages`. With `maxPages: false`, `_last` becomes `false`.
- `deprecated.rb:55` (`return value unless value && @options[:max_pages]`) is `deprecated.ts:68-71`. With `maxPages: false`, `Math.min(value, false)` is `0`.
- `deprecated.rb:64` (`super unless @options[:max_pages] && @page >= @options[:max_pages]`) is `deprecated.ts:80-81`. With `maxPages: false`, `next` is always `null`.
- `vendor/pagy/43.8.9/gem/lib/pagy/classes/request.rb`, `resolve_limit` (`@options[:limit] || DEFAULT[:limit]`, `@options[:limit_key] || DEFAULT[:limit_key]`) is `packages/pagy/lib/classes/request.ts`, `resolveLimit`, with `??`. With `limit: false`, it returns `false` where Ruby returns the default.

## Converged shape

Each read treats both `null` and `false` as unset, and still treats `0` and `""` as set: `maxPages != null && maxPages !== false && ...`, in Ruby's branch order.

## Acceptance criteria

- `maxPages: false` leaves `last`, `page` and `next` as they are without the option, for offset, countless and keynav.
- `resolveLimit` with `limit: false` returns `Pagy.DEFAULT.limit`, and `limitKey: false` uses the default key.
- A pagy test covers each and fails before the change.
