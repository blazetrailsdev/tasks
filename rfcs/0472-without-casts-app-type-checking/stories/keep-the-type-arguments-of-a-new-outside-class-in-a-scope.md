---
title: "Keep the type arguments of a new outside class in a scope"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

`ts.isNewExpression` in `readType` (`packages/activerecord-cli/lib/type-virtualization/walker.ts`) drops the type arguments given to a class declared outside the scope, so a type parameter that no argument fixes is `unknown`. Found in review of trails#12137; it is older than that PR, but a field of a scope's class now shows it, where the whole class was `any` before:

- `return new Map<string, Page>()` is `Map<unknown, unknown>`, and so is the field of `class L { m = new Map<string, Page>(); }`. `new L().m.get("a").title` is then an error in a valid app. `new Set<Page>()` and `new Box<Page>()` do the same.
- `class L { 3 = "x"; }` with `new L()[3]`, and `({ 3: "x" })[3]`, are `unknown`: a numeric member name is not found by a numeric index.

`m: Map<string, Page> = new Map()` and a generic class declared in the scope are right. `typeOfBase` already writes `typeof X<...>` for a base class. Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- `new Map<string, Page>()`, `new Set<Page>()` and `new Box<Page>()` keep their type arguments, returned directly and held in a class field, and `new L().m.get("a")` is `Page | undefined`.
- A numeric member name is read by a numeric index, on a class and on an object literal.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
