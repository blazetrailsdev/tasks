---
title: "trails-tsc-lets-a-readable-value-outrank-an-unread-annotation"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps:
  - trails-tsc-follows-a-model-handed-over-beside-an-instance
deps-rfc: []
est-loc: null
priority: null
pr: trails#12193
claim: "2027-01-02T00:12:06Z"
assignee: "trails-tsc-lets-a-readable-value-outrank-an-unread-annotation"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. Since trails#12176 a receiver that holds a value the analyzer cannot read counts as one that may call any member of that name (`usersOfMember`, `packages/activerecord-cli/lib/type-virtualization/module-links.ts`). The annotation of a value is itself one of those values (`heldIn`, `returned` and the cast arm of `valuesIn` add `typesIn(type)`), so an annotation that does not name a class makes a readable value unread.

With `interface I { f(k: any): void }`, `Logs#f` only logging and `S#f` writing the list elsewhere, each form below types Post's column `TimeWithZone | Time`. It was `TimeWithZone` before trails#12176.

    const s: I = new Logs(); s.f(Post);              // also (new Logs() as I) and a field typed I
    type L = Logs; const s: L = new Logs(); s.f(Post);
    function g(): any { return new Logs(); } g().f(Post);
    class B { m(): this { return this; } f(k: any) { log(k); } } new B().m().f(Post);

Where every value is readable, the values decide and an unread annotation adds nothing. An alias of a class is that class, which `resolvedType` already follows for collections.

## Acceptance criteria

- [ ] Each form above leaves Post `TimeWithZone`, in `trails-tsc` and the editor plugin, with a row in the "only reads changes no column" table of `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with `new S()` or with `make()`, a call the analyzer cannot read, in place of the readable value, still give `TimeWithZone | Time`. So do `const s: Logs | App = make()` and a parameter typed `I` that an unread caller passes.
