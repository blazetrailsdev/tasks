---
title: "read-an-index-and-an-alias-inside-a-scope-class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - type-the-members-of-a-class-declared-in-a-scope
deps-rfc: []
est-loc: null
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

Inside a class declared in a scope's function, a member is read through `this`, `super` or the class's own name (trails#12137, `typeOfOwn` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`). Two forms are not, and give `unknown`. Found in review of trails#12137:

- `class L extends Array<Page> { first() { return this[0]; } }`: `typeOfOwn` runs only when `accessName` returns a name, so an index is not read, though `new L()[0]` is.
- `class L { static a = 1; static b() { const x = L; return x.a; } }`: `typeOfOwn` compares the identifier itself with the class, so an alias of the class is not read, though `return L.a` is.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- `new L().first()` is `Page` in the first form, and `L.b()` is `number` in the second.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
