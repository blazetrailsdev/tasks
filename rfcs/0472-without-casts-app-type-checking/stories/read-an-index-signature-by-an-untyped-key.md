---
title: "Read an index signature by an untyped key"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

`at` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` reads an index by a key whose type is `unknown` through neither `keyof __L` nor `string`, so an object with an index signature falls to `unknown`. Found in review of trails#12137; it is older than that PR.

`class L { a: Record<string, any> = {}; } return new L().a[a];`, with an untyped parameter `a`, is `unknown`. TypeScript gives `any`. The same read outside a class goes through the same `at`.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- An untyped key on a type with a string index signature gives that signature's value type: `any` for `Record<string, any>`, `Page` for `Record<string, Page>`, inside a class and outside one.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
