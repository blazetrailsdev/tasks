---
title: "Bound the text of scope classes in a generic function"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - type-the-members-of-a-class-declared-in-a-scope
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`spelled` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` (trails#12137) never binds a class that mentions a generic function's own type parameter (`isBound`), so each use writes its text again, and neither `depthOf` nor `baseDepthOf` counts it without an outside base. The text grows exponentially. Found in review of trails#12137:

- `function h<T>(v: T) { class C0 { v!: T; } class C1 { a = new C0(); b = new C0(); } ... }` is 34 KB at 10 levels, 541 KB at 14 and 2.2 MB at 16.
- Three levels that each `extends Sec`, with three methods each returning the level below, are 41 KB and take 6.8 s to check.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- The text emitted for a scope has a fixed upper size: count the classes as they are spelled, and give `any` past a fixed number.
- Both forms above check in no more than twice the time of `return 1`.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
