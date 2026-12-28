---
title: "Audit the 38 Active Record sites that branch on Symbol for a missing arm"
status: ready
updated: 2026-07-27
rfc: "0082-ruby-ts-idiom-conversion-classes"
packages: ["activerecord"]
cluster: null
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

Many Rails APIs branch on whether an argument is a `Symbol` or a `String`. A port that drops one arm changes SQL or callback dispatch without an error. The spelling is settled: CLAUDE.md § "Ruby idioms that do not translate literally" gives the three positions, and RFC 0466 owns the data position.

The three stories this one linked are done: `audit-model-and-test-order-arg-symbol-vs-string` (trails#10084), `collection-callback-symbol-arm-coverage` (trails#10166) and `compare-normalize-symbol-row-column-keys` (trails#6189). The audit itself was not done. `vendor/rails/v8.1.4.1/activerecord/lib` has 38 lines that test for a Symbol (`is_a?(Symbol)`, `Symbol ===`, `when Symbol`).

## Acceptance criteria

- Each of those 38 sites is listed with its trails counterpart and a verdict: both arms ported, an arm missing, or not ported.
- A site with a missing arm is fixed here, or has a story that names its Rails `file:line`.
- Sites RFC 0466 already covers are marked as such and left to it.
