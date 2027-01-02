---
title: "trails-tsc compares a member it cannot restate with a merged interface's heritage"
status: draft
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Where a class retypes an inherited attribute, trails-tsc compares the class with what its app-written merged interface `extends`, through a generated `__WrittenInherited<Name>` interface (`writtenInterfaceLines`, `packages/activerecord-cli/lib/type-virtualization/virtualize.ts:543`, from trails#12222). `comparedMember` (`:480`) writes `any` for a member whose type it cannot restate, so a clash on that member is not reported, where TypeScript reports it on the same class without the retyping `attribute` call:

- `:515` and the line after it: no written type, the body uses `this`, and the inferred type is not a primitive (any such member in a generic class).
- `:500`: the signature mentions `this` and is overloaded, has no written return type, or has a parameter that is destructured, untyped or defaulted.
- `:509`: an optional method of a generic class.
- `memberName` (`:473`) returns `undefined` for a computed name other than an identifier path such as `[KEY]`, so the member is not compared.

For example, with `interface HasTags { tags(): number[] }`, `interface Parcel extends HasTags {}` and a retyping `Parcel` that writes `tags() { void this; return ["a"]; }`, nothing is reported.

There is no Rails counterpart (TypeScript tooling).

## Acceptance criteria

- Each of the four cases above reports an error where the same class without its `attribute` call does, and nothing where that class reports nothing.
- Each has a row in "reports a property of a merged interface that does not match the superclass's" in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts`, which already compiles both forms. The existing rows keep their results.
- A case that TypeScript cannot express is left as `any` and named in the closing PR.
