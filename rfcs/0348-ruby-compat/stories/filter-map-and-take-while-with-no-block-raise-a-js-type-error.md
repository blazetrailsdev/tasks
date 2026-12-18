---
title: "filter_map and take_while with no block raise a JS TypeError where MRI answers an Enumerator"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: enumerator arms are new surface"
---

## Context

Found while shipping trails#10991. With no block, `[3, 1].filter_map` and `[3, 1].take_while` answer an Enumerator on ruby 3.3.11 (`enum_filter_map`, `vendor/ruby/v3.3.11/enum.c:550`, and `rb_ary_take_while`, `vendor/ruby/v3.3.11/array.c:7565`, both open with `RETURN_ENUMERATOR`).

In trails both raise a JS `TypeError` "yielder is not a function": `filterMap` and `takeWhile` in `packages/ruby-compat/lib/enumerable.ts` call the block unguarded, and the `ARRAY_METHOD_TABLE` entries (`packages/ruby-compat/lib/array.ts`, `filterMap: (self, block) => filterMap(self, block)`, `takeWhile` likewise) and `Enumerable.prototype.filterMap` / `takeWhile` pass a missing block straight through. `packages/ruby-compat/test/array.trails.test.ts` ("answers every Enumerable-module name as the module does over each") pins the raise on both paths as the current behaviour.

`enumerable-module-block-less-arms-return-enumerator` covers `findAll`, `groupBy`, `map` and `find` only, and `eachSlice` already answers `toEnum` with no block.

## Acceptance criteria

- `filterMap` and `takeWhile` with no block answer the Enumerator MRI's `RETURN_ENUMERATOR` answers (the shape `eachSlice` already takes), for an Array send and for the Enumerable module over `each`.
- `rbFSend([3, 1], "filterMap")` and `rbFSend([3, 1], "takeWhile")` are covered in `array.trails.test.ts`, replacing the two `toThrow()` rows.
- No other `ARRAY_METHOD_TABLE` entry that MRI opens with `RETURN_ENUMERATOR` / `RETURN_SIZED_ENUMERATOR` raises a JS error with no block; list any that still do in the PR body.
