---
title: "trails-tsc-follows-new-this-and-object-keys-over-a-module"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's skip list, because `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` then returns an unconverted time. Two writes are missed, so the column keeps the wrong exact type `TimeWithZone`. `main` missed both before trails#12125 too.

**`new this(k)` in a static method**, the usual service-object shape:

    export class Svc {
      static call(k: any) { return new this(k).run(); }
      constructor(private k: any) {}
      run() { this.k.skipTimeZoneConversionForAttributes = []; }
    }
    Svc.call(Post);

`new Svc(k).run()` in the same static is followed. In `packages/activerecord-cli/lib/type-virtualization/value-flow.ts`, `callsOf` finds a constructor's callers through the references to its class's name (`isConstructor ? callsOf(fn.parent, seen)`), and `this` is not one. Also missed: a constructor that writes directly, one that assigns `this.k = k`, a passed list, and an `ApplicationService.call` that a subclass inherits.

**A module's models taken by `Object.keys`**: `import * as ms from "./models.js"`, then `for (const n of Object.keys(ms)) (ms as any)[n].skipTimeZoneConversionForAttributes = [];`. `Object.values(ms)` is followed.

## Acceptance criteria

- [ ] `new this(k)` in a static reaches the class's constructor, in one file and across files, for each form above. A static inherited by a subclass constructs the subclass.
- [ ] A service whose `run` only reads `this.k` leaves the column `TimeWithZone`.
- [ ] The `Object.keys(ms)` loop types the column of every model in the module `TimeWithZone | Time`.
- [ ] Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
