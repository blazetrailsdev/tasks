---
title: "Call an optional nullable member of a scope class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

With `const self = this; class L { rel = self; g?: (() => Page) | null; }`, `new L()!.g?.()` and `(a ? new L() : null)?.g?.()` are `unknown`; TypeScript gives `Page | undefined`. A parameter property `public g?: (() => Page) | null` does the same. Found in review of trails#12137, which fixed the same gap for a member that is not optional.

The cause is the optional arm of `memberOfClass` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`, which tests the whole member at once. The reviewer ran this in its place, with no type error and no failing test:

`(__F extends ${type} ? __R : __F extends null | undefined ? never : unknown)${absent}`

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- The forms above are `Page | undefined`, and `g?: (() => Page) | (() => Big)` called is `Page | Big | undefined`.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
