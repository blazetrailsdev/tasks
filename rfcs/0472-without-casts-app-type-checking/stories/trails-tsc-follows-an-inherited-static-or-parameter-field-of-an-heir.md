---
title: "trails-tsc-follows-an-inherited-static-or-parameter-field-of-an-heir"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T20:25:21Z"
assignee: "trails-tsc-follows-an-inherited-static-or-parameter-field-of-an-heir"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. trails#12176 makes a field a used subclass replaces count (`membersIn`, `packages/activerecord-cli/lib/type-virtualization/module-links.ts:520-524`), but only when that subclass itself is made and the field is an instance property.

With `S#f` writing the list, `Logs#f` only logging, and `class P { s: any = new Logs(); go() { this.s.f(Post); } }` in a linked file, each form below calls `S#f` on `Post`, and Post's column stays `TimeWithZone`. It did before trails#12176 too, so none is a regression.

- The replacing class is only extended, often because it is abstract. `isUsed(Q)` is false and `Z` has no own `s`:

      class Q extends P { s = new S(); }
      class Z extends Q {}
      new Z().go();

- The field is a parameter property, which `nearest` does not see and `propertiesIn` does:

      class Q extends P { constructor(public s: any) { super(); } }
      new Q(new S()).go();

- The field is static. `isExact` skips heirs for every static holder:

      class P { static s: any = new Logs(); static go() { this.s.f(Post); } }
      class Q extends P { static s: any = new S(); }
      Q.go();

For a used heir, take the nearest member on its path up to the class that holds the read, and include parameter properties and statics.

## Acceptance criteria

- [ ] Each form above gives `TimeWithZone | Time` for Post and leaves User exact, in `trails-tsc` and the editor plugin, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with `new Logs()` in place of `new S()`, and a replacing class that is never made and has no made heir, leave Post `TimeWithZone`.
