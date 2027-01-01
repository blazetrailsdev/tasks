---
title: "type-a-scope-class-member-that-returns-its-own-class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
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

A class declared in a scope's function has its members typed (trails#12137), and a member that cannot be read is `unknown`. Three common forms are not read, so using their result is an error in a valid app. Found in review of trails#12137:

- `next() { return this; }`: `typeOfOwn` and the `ThisKeyword` case of `readType` (`packages/activerecord-cli/lib/type-virtualization/walker.ts`) give no type to `this` inside a class, so `new L().next().a` is an error.
- `static make() { return new L(); }` and `clone() { return new L(); }`: `typeOfClass` meets the class it is reading (`reading.has(node)`) and returns `undefined`, so `L.make().a` is an error.
- `*[Symbol.iterator]() { yield 1; }` without an annotation: `returnedBy` returns only the annotation of a generator, so the instance cannot be iterated.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

The emitted text is one anonymous type, so a type that contains itself cannot be spelled in it directly.

## Acceptance criteria

- `new L().next().a`, `L.make().a` and `new L().clone().a` have no type error, and are `a`'s type where the emitted text can express it, else `any`.
- `for (const x of new L())` has no type error for an unannotated generator.
- Any other member that cannot be read stays `unknown`.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
