---
title: "Read Object's members inside a scope class with a base"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - type-the-members-of-a-class-declared-in-a-scope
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

In a class declared in a scope's function, a member every object or class has is read from `Object` or `Function` (`nativeProperty` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`, trails#12137). `typeOfInherited` uses it only for a class with no base. With a base declared outside the scope, these are `unknown` inside the class, though `new L().toString()` is `string` from outside. Found in review of trails#12137:

- `class L extends Sec { t() { return this.toString(); } }`, and `this.constructor.name`
- `static t() { return this.name; }` and `static t() { return L.name; }`
- `super.toString()` in an override

`extends Error` and `extends Box<Page>` do the same. Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- Each form above is `string`, and stays `any` where the base is `any`.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
