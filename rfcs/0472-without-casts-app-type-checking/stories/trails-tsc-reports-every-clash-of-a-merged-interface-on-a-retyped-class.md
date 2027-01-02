---
title: "trails-tsc reports every clash of a merged interface on a class that retypes an attribute"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

A class that changes an inherited attribute's type gets its type clash under a generated `/** @ts-ignore */` on the merged interface's header (`packages/activerecord-cli/lib/type-virtualization/virtualize.ts`, `TS_IGNORE`). TypeScript reports some of the app's own errors on that same line, so they are hidden. `writtenProperties` (`virtualize.ts:439`) copies the properties of an interface the app writes into the class body, and those are reported. These are not:

- a method or accessor that the app's merged interface declares, such as `weigh(): string` over `weigh(): number`;
- anything that interface inherits, such as `interface Parcel extends HasRank {}` with `rank: Date` over an integer `rank`.

The same code on a class that retypes nothing reports TS2430, TS2415 or TS2320. Rails has no counterpart: a merged interface is a TypeScript construct.

One shape to try is a second generated interface that extends the app's heritage and `Omit<Superclass, retyped names>`, with no ignore on it. Check it for false reports and for an unused-name error before choosing it.

## Acceptance criteria

- Both cases above report an error on a class that retypes an attribute.
- A merged interface that matches the superclass reports nothing.
- The test "reports a property of a merged interface that does not match the superclass's" in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts`, which pins the limit, expects the errors instead.
