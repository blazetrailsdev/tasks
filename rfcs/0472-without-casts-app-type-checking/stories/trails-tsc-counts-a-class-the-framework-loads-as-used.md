---
title: "trails-tsc-counts-a-class-the-framework-loads-as-used"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's skip list, because `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` then returns an unconverted time.

`isCallable` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` drops a call on `this` in one file when it can reach the method only in a subclass that `isUsed` finds nothing naming. Trails loads controllers, jobs and mailers by name, so app code often never names them. The write is then lost and the column keeps the exact type `TimeWithZone`, which is wrong:

    class Base { index() { this.reset(Post); } reset(k: any) {} }
    export class PostsController extends Base { reset(k: any) { k.skipTimeZoneConversionForAttributes = []; } }

A controller that calls its own or an inherited method is right since trails#12125. Counting every exported class as used is not enough by itself: it widens the committed case "an heir nothing makes in a linked file that only reads changes no column".

## Acceptance criteria

- [ ] The snippet above types Post's column `TimeWithZone | Time` in `trails-tsc` and in the editor plugin, and User's `TimeWithZone`.
- [ ] A class the framework loads by name counts as used, also when the base class is in another file.
- [ ] Both have a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`, and "an heir nothing makes" still passes.
