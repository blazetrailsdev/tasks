---
title: "trails-tsc-compares-holders-of-a-property-written-later"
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

`membersAssigned` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` collects every value written to a property of a given name, whichever object holds it. With `S#f` writing `k.skipTimeZoneConversionForAttributes` in one file and `B#f` only logging:

    const o = { s: new B() };
    o.s.f(Post);
    const q: any = {};
    q.s = new S();

Post's time column is typed `TimeWithZone | Time`, though `o.s` is never an `S`. It should be `TimeWithZone`, as it was before trails#12125: nothing changes the list that `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. The write to `q.s` may even be in a third file. Class fields behave the same way.

## Acceptance criteria

- [ ] The snippet above leaves Post's column `TimeWithZone` in `trails-tsc` and in the editor plugin, for an object literal's property and for a class field.
- [ ] A write whose holder may be the same object (`o.s = new S()`, an alias of `o`, a holder that cannot be read) still gives `TimeWithZone | Time`.
- [ ] Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
