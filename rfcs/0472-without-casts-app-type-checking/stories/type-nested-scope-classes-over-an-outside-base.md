---
title: "type-nested-scope-classes-over-an-outside-base"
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

A class declared in a scope's function has its members typed (trails#12137). Two limits are left in `packages/activerecord-cli/lib/type-virtualization/walker.ts`. Found in review of trails#12137:

- `class L extends Sec { a = 1; } return h(new L()).toString(); function h<T extends Sec>(v: T): T {}` is `unknown`. `propertyOf` reads `Object`'s and `Function`'s members (`nativeProperty`) only where the holder is the class itself, and `keyof` leaves them out of an inferred type.
- Classes with a base declared outside the scope that hold each other are `any` past `MAX_BASE_DEPTH`, because checking the emitted type takes about 3.5 times longer per level. The cost is the conditional type that `textOfClass` writes for each such class.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- `h(new L()).toString()` is `string`.
- `class C0 extends Sec { k = 1; } class C1 extends Sec { a = new C0(); }` continued to `C8` is typed, and `new C8()` takes no more than twice the time of `new C2()` to check.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
