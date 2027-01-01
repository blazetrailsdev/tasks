---
title: "Read a call of an any value outside a scope class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

A call of a member typed `any` is `unknown` in a scope that declares no class: `return Page.any().zz();`, where `static any(): any`. TypeScript gives `any`, so the next read on the result is an error in a valid app. `new`, `for...of` and a tagged template on such a value go through the same helper.

`taken` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` writes the `0 extends 1 & __F ? any` test (`unlessAny`) only once the scope has read one of its own classes (`isClassRead`), as does `at` for an index and the object spread. trails#12137 added it there. Writing it always broke 15 "types a scope that returns ..." tests in `transitive-extends-walker.trails.test.ts`, which pin the emitted text, and `isPlain` in `synthesize.ts` reads how that text ends.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- `Page.any().zz()`, `new (Page.any().K)()`, `for (const q of Page.any()) return q;` and `Page.any()[a]` are `any` in a scope that declares no class.
- `isClassRead` is gone, and a scope that returns a plain relation still gets no declared return type.
- Each has a row in "types a scope by the value each return form gives", for `trails-tsc` and the editor plugin.
