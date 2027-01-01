---
title: "trails-tsc-follows-a-replaced-list-item-and-an-heirs-field"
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
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. trails#12150 makes a property replaced later count, whichever way it is written (`membersAssigned`, `packages/activerecord-cli/lib/type-virtualization/module-links.ts:564`). A replaced list item and a field a subclass replaces are still missed.

With `S#f` writing the list and `Logs#f` only logging, both in a linked file, each of these calls `S#f` on `Post`, and Post's column stays `TimeWithZone`:

    const l: any[] = [new Logs()];
    l[0] = new S();            // also l.splice(0, 1, new S()) and l.fill(new S())
    l[0].f(Post);

    class P { s: any = new Logs(); go() { this.s.f(Post); } }
    class Q extends P { s = new S(); }
    new Q().go();

`itemsAdded` (`module-links.ts:523`) reads only the calls `ADDS_ITEM` (`:521`) names: `push`, `unshift`, `add` and `set`. `membersIn` (`:456`) reads a field from the class around `this` and its bases, never from an heir.

## Acceptance criteria

- [ ] Each form above gives `TimeWithZone | Time` for Post and leaves User exact, in `trails-tsc` and the editor plugin, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same writes to another list, and a field of an unrelated class, leave Post `TimeWithZone`.
