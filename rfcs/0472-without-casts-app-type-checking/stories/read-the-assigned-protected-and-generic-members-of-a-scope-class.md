---
title: "read-the-assigned-protected-and-generic-members-of-a-scope-class"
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

A class declared in a scope's function has its members typed (trails#12137), and a member that cannot be read is `unknown`. TypeScript reads three more forms that `packages/activerecord-cli/lib/type-virtualization/walker.ts` does not, so using them is an error in a valid app. Found in review of trails#12137:

- `class L { a; constructor() { this.a = 1; } }`: `typeOfMember` reads a field's type or initializer only. TypeScript types `a` as `number` from the constructor.
- `class L extends Sec { run() { return this.q; } }` with `q` protected in `Sec`: `typeOfOwn` reads an inherited member with `propertyOf`, and `keyof` leaves out a protected member.
- `class L { e<T>(x: T): T { return x; } }` called as `new L().e(1)`: `returnOf` takes the return type with `T` erased. `instantiated` does this for a local function already.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- `new L().a` and `new L().e(1)` are `number`.
- `new L().run()` is the type of `q`, or `any` where the emitted text cannot express it.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
