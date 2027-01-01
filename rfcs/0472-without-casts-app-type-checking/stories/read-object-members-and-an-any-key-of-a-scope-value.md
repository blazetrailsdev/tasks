---
title: "Read Object's members and an any key of a scope's value"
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

`at` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` looks a name or key up with `keyof`. Two reads that TypeScript types are `unknown`. Both are also `unknown` outside a class, before trails#12137, in whose review they were found:

- A member of `Object`, which `keyof` leaves out: `new L()!.toString()` and `(a ? new L() : null)?.constructor.name`, where `class L` holds no relation. `new L().toString()` and the same reads on a class that holds the relation are `string`.
- A key typed `any`: `new L().ps[new L().a]` with `ps: Page[]` and `a: any`, and `Page.all()[Page.any()]`. TypeScript gives `Page`.

`read-an-index-signature-by-an-untyped-key` is the same function with an untyped key and a string index signature. Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- The first form is `string` and the second `string | undefined`; both stay `any` over an `any` holder.
- An array indexed by a key typed `any` gives its element type.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
