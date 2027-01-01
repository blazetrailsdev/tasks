---
title: "trails-tsc-follows-destructured-awaited-and-listed-instances"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12150
claim: "2027-01-01T01:27:11Z"
assignee: "bound-the-text-of-scope-classes-in-a-generic-function"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin follow a model or its `skipTimeZoneConversionForAttributes` into an instance method of another file only when the instance's class can be read from the expression that holds it (`valuesIn` and `holdersOf` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts`). `usersOfMember` in that file drops a holder it cannot read, so a write behind one is not seen across files and the column keeps the exact type `TimeWithZone`. In one file the write is kept.

At run time the write changes what the attribute returns: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

With `export class S { f(k: any) { k.skipTimeZoneConversionForAttributes = []; } }` in one file, these calls in another are missed. They were missed before PR trails#12125 too:

- `const { s } = { s: new S() }; s.f(Post)` and `const [s] = [new S()]; s.f(Post)`
- `class R { get s() { return new S(); } }`, then `new R().s.f(Post)`
- `m.get("a")!.f(Post)` where `m` is a `Map` holding an `S`
- `const s = await Promise.resolve(new S()); s.f(Post)`, and `s = await mk()` with an async `mk`
- `[new S()].forEach((s) => s.f(Post))` and `[new S()].at(0)!.f(Post)`
- `const l: S[] = load(); l[0].f(Post)`

The destructured and getter forms were tried on that PR and worked: `heldIn` reads a `BindingElement` through `boundTo` / `holderOf`, and a `GetAccessor` through `returnsOf`. They were left out for size.

## Acceptance criteria

- [ ] Each form above types the column `TimeWithZone | Time` for the model passed and leaves every other model `TimeWithZone`, in `trails-tsc` and in the editor plugin.
- [ ] Each form has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`, in the table of linked-file writes.
- [ ] The existing "in a linked file that only reads changes no column" cases still pass.
