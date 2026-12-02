---
title: "Array sends read ARRAY_METHOD_TABLE before the prototype walk, and the table holds first"
status: in-progress
updated: 2026-12-01
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [ruby-compat-dispatch-bench-is-checked-in]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10991
claim: "2026-12-01T22:48:51Z"
assignee: "boot-graph-ratchets-largest-cycle-and-subpath-closures"
blocked-by: null
closed-reason: null
---

## Context

`sendInternal` (`packages/ruby-compat/lib/object.ts`) tests `STRING_METHOD_TABLE` before it walks the receiver's prototype chain, and tests `ARRAY_METHOD_TABLE` after it. `Array#first` is not in `ARRAY_METHOD_TABLE` (`packages/ruby-compat/lib/array.ts:1472`) at all, so the send falls to the Enumerable-module arm, which builds an `{ each }` wrapper per call.

Measured: `rbFSend(arr, "first")` 1,771 ns against `first(arr)` 10 ns; `rbFSend(arr, "size")` 623 ns against `rbFSend(str, "size")` 162 ns. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest; `scripts/bench/ruby-compat-dispatch.mts` reproduces them.

## Acceptance criteria

- [ ] `ARRAY_METHOD_TABLE` holds each name an Array receiver answers today only through the Enumerable-module arm (`first` among them; the PR body lists them), each citing its `array.c` line. No name is answered that `rbFSend` does not already answer for an Array: this story changes cost, not surface (CLAUDE.md § "A dispatch by name is spelled directly").
- [ ] An Array receiver's table entry is found before the prototype walk, as a String's is; an own or prototype member that Ruby would not answer (`length` as a JS property) is unchanged.
- [ ] `basicObjRespondTo` answers the same names `sendInternal` dispatches for an Array.
- [ ] `rbFSend(arr, "first")` measures under 100 ns and `rbFSend(arr, "size")` under 200 ns; the figures are in the PR body.
