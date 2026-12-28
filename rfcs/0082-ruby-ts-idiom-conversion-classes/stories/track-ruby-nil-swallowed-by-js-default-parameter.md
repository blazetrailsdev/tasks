---
title: "Ruby nil spelled as undefined is swallowed by JS default parameters"
status: draft
updated: 2026-08-16
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: ["arel", "activerecord"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby tells "argument omitted" from "argument passed as nil". A TypeScript default parameter does not: it replaces an explicit `undefined` with the default. So a caller that spells Ruby nil as `undefined` silently gets the default. Typecheck and the call gates cannot see it.

The case that surfaced it (trails#6600) was `arel.distinct(undefined)`, which took `distinct(value = true)` and wrote `SELECT DISTINCT` for every relation. That PR settled the single-value readers on `null`. CLAUDE.md describes the trap under kwargs. The sweep has not been done, and no lint exists.

Arel's candidates today, in `packages/arel/lib/select-manager.ts`: `distinct(value = true)` at `:201` and `lock(locking = sql("FOR UPDATE"))` at `:87`. `skip` (`:71`) and `take` (`:285`) have no default and are safe.

## Acceptance criteria

- List the functions in `packages/arel/lib` and `packages/activerecord/lib/relation` that have a default parameter where the Ruby method has one.
- For each, every caller that can hold a Ruby nil passes `null`. Fix the reader that yields `undefined`, not the call site.
- A regression test covers each defect found, and fails without the fix.
- The PR says whether a lint for this is workable.
