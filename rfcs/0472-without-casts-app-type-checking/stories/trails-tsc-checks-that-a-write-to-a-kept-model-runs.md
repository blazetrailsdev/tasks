---
title: "trails-tsc-checks-that-a-write-to-a-kept-model-runs"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's skip list, because `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` then returns an unconverted time. A model that an instance's method or setter keeps in a field is widened even when nothing calls the method that writes:

    // n.ts
    export class R {
      m: any;
      use(k: any) { this.m = k; }
      reset() { this.m.skipTimeZoneConversionForAttributes = []; }
    }
    // another file
    const r = new R();
    r.use(Post);

Post's column is `TimeWithZone | Time` and should be `TimeWithZone`. The same happens with `set model(k) { this.m = k; }` and `r.model = Post`, when only a method that reads `this.m` is called, and with a fluent `new R().use(Post).show()`. The constructor form, `new R(Post)`, is exact.

In `packages/activerecord-cli/lib/type-virtualization/value-flow.ts`, `visitArguments` asks `isRunBy` whether the writing method runs only when the call is a `new` (`isMade && !isRunBy(link)(call.expression)(start)`), so a value that arrives through a method or a setter is never checked. Before trails#12125 the form was not followed at all, so the real write, with `r.reset()` called, was missed; it is followed now.

A trial that also skipped a non-`new` call from another file, unless some access can reach the writing method (`accessesOf`, `holdersOf` and `canReach` in `module-links.ts`, an unreadable holder counting as a reach), fixed the `use(k)` form and kept `r.reset()`, `go(r)` with `o.reset()`, and `r[name]()` widened. It did not fix the setter.

## Acceptance criteria

- [ ] Each form above leaves Post's column `TimeWithZone` while nothing calls `reset`, in `trails-tsc` and in the editor plugin.
- [ ] With `r.reset()`, `go(r)` whose body calls `o.reset()`, or `r[name]()`, the column is `TimeWithZone | Time`.
- [ ] Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
