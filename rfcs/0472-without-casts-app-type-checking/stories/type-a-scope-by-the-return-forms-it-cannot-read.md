---
title: "type-a-scope-by-the-return-forms-it-cannot-read"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - trails-tsc-reads-every-included-hook-macro
deps-rfc: []
est-loc: null
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

trails#12074 types a scope by what its body returns, read from syntax by `readScopeReturns` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`. A return expression it cannot read is still typed as the model's relation, which is a wrong claim about the value. The run-time rule is `_exec_scope(...) || self`: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`, called from `vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154-188`.

Forms it does not read:

- an object literal, a regular expression, a bigint literal, a class or function expression, a tagged template
- optional chaining (`a?.b`), element access (`a[0]`), a compound assignment
- a `let` or destructured local, a parameter with a default and no annotation
- a call of a local function with no return annotation
- a generic function: `Promise.resolve(page)` is typed `Promise<unknown>`, because `ReturnType` cannot instantiate it

## Acceptance criteria

- Each form above is typed by its value, in `trails-tsc` and the editor plugin.
- A return expression that still cannot be read is not typed as the model's relation alone.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
