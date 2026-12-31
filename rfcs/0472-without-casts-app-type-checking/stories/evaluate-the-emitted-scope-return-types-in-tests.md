---
title: "Evaluate the emitted scope return types in tests"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

The scope-return cases in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` compare the text of the emitted type. The `sum`, `numeric`, `member` and `falsy` helpers there repeat the templates of `readScopeReturns` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`, so a template that evaluates to the wrong type still passes. Two such errors in `sum` were found only in review of trails#12074: `any + number` gave `string`, then `any + string` gave `string | number | bigint`.

The case "a sum with a string call" calls `Page.load()`, which returns a `Page` and not a string, so it does not test what its name says.

The type must match the value the scope returns: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154-188` and `_exec_scope` in `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- "a sum with a string call" calls a method that returns `string`.
- TypeScript evaluates the emitted types in a test, and the test compares the result: sums (`any` with a number, `any` with a string, two numbers, two bigints), `numeric`, and the narrowed left side of `&&`, `||` and `??`.
- The test fails when the string arm of `sum` is moved after its `unknown` arm.
