---
title: "trails-tsc lets a class method with its own this type take a subclass that retypes an attribute"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

A subclass that changes an inherited attribute's type is not assignable to its superclass in TypeScript. trails-tsc gives it a type-only `_retypes` member, and the superclass's scopes and plain class methods accept it (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:1418`, `:1537-1538`). A class method that has its own type parameter for `this` still has `__Record extends <Model>` (`synthesize.ts:1421-1430`), so `static search<T extends typeof Post>(this: T)` rejects `SpecialPost.all().search()` where `SpecialPost` retypes an attribute.

Rails sends the method to the relation's own class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/delegation.rb:117-130` (`model.public_send`). The subclass inherits the method, so the call works.

The converged shape accepts the subclass there too, and types `this` as the subclass. Bounding `__Record` by the `_retypes` member alone was tried in trails#12211 and broke `Archive.all().built()` in the type tests, so the record type has to keep its inference.

## Acceptance criteria

- `SpecialPost.all().search()` compiles for a class method with `this: T extends typeof Post`, and its result is typed by `SpecialPost`.
- A relation of an unrelated model is still rejected.
- `packages/activerecord/dx-tests/virtualized/retyped-attributes.test-d.ts` covers both.
