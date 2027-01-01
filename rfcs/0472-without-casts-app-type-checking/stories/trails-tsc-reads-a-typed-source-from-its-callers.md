---
title: "trails-tsc-reads-a-typed-source-from-its-callers"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. For `Object.assign(this, o)`, `shapeOf` (`packages/activerecord-cli/lib/type-virtualization/module-links.ts:585`) takes the keys a parameter's literal type names as all the keys `o` holds. TypeScript does not promise that: an object passed through a variable may hold more.

With `S#f` writing the list and `Logs#f` only logging, in a linked file, this compiles, runs `S#f` on `Post`, and leaves Post's column `TimeWithZone`:

    class H { s: any = new Logs(); constructor(o: { n: number }) { Object.assign(this, o); } go() { this.s.f(Post); } }
    const a = { n: 1, s: new S() };
    new H(a).go();

Main before trails#12150 misses it too. Treating every typed parameter as unread is too wide: `new H({ n: 1 }).go()` must stay exact, and has a case ("a typed parameter assigned").

## Acceptance criteria

- [ ] The form above gives `TimeWithZone | Time` for Post and leaves User exact, in `trails-tsc` and the editor plugin, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] A parameter whose callers pass only objects without the property leaves Post `TimeWithZone`.
