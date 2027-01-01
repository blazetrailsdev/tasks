---
title: "trails-tsc-keeps-a-column-exact-when-no-call-changes-a-kept-list"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once its model's `skipTimeZoneConversionForAttributes` list may change, because `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` then returns an unconverted time. After trails#12125 a list or model that is kept, and that no running code changes, is still widened in these forms, as it was before that PR. Below, `x` is the skip list.

- A static field, across files. With `export class W { static k: any; static add(l: any) { this.k = l; } static fill() { this.k.push("a"); } static get() { return this.k; } }`, `W.add(Post.x)` widens Post's column though nothing calls `W.fill`. A third file that only reads, `W.get().join()`, does not change that.
- One file. With `class A { constructor(public k: any) {} f() { this.k.x = []; } }`, `new A(Post)` widens though nothing calls `f`. So does an instance whose `add` keeps the list, when only its method that reads the list is called.

Both follow from `isCallable` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts`: a call and a method in one file, and a static reached through its class, count as able to run whether or not anything calls them. Narrowing that rule form by form lost real writes during trails#12125, so a change here needs the write cases first.

## Acceptance criteria

- [ ] Each form above leaves Post's column `TimeWithZone` while nothing calls the method that writes, in `trails-tsc` and in the editor plugin.
- [ ] Calling the method that writes, from the same file, another file or by a computed name, still gives `TimeWithZone | Time`.
- [ ] Every existing "in one file" and "in a linked file" case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` still passes, and each form above has a case there.
