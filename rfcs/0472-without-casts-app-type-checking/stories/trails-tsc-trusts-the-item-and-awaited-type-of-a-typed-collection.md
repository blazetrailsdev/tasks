---
title: "trails-tsc-trusts-the-item-and-awaited-type-of-a-typed-collection"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. Since trails#12176 an instance and a model handed to code the analyzer cannot read widen the column (`isUnreadCall`, `packages/activerecord-cli/lib/type-virtualization/module-links.ts`). That PR keeps a built-in collection and a typed value exact by reading the declared type (`typeHeld` / `typeOfValue`, `trusted`), but some typed forms are still taken for unread code.

With `class K { model(k: any) { k.x = []; } }` never given a model, and `Logs#f` only logging, each form below types Post's column `TimeWithZone | Time`. It was `TimeWithZone` before trails#12176.

- An unread item added to a typed collection, whose item type is readable:

      const l: Logs[] = []; l.push(make()); for (const s of l) s.f(Post);
      const m: Map<string, Logs> = new Map(); m.set("a", make()); m.get("a")!.f(Post);

  The same as a field. `itemsIn` adds what `itemsAdded` returns without the filter `trusted` applies to a declared value.

- An async function that returns a collection. `typeOfValue` has no arm for `await`:

      async function g(): Promise<Map<any, any>> { return make(); } (await g()).set(new K(), Post);

- With `w: Map<string, Map<any, any>>`, its entries and a field taken from `this`:

      for (const [, m] of w.entries()) m.set(new K(), Post);
      const { w } = this; w.get("a")!.set(new K(), Post);

## Acceptance criteria

- [ ] Each form above leaves Post `TimeWithZone`, in `trails-tsc` and the editor plugin, with a row in the "only reads changes no column" table of `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with an item, a return type or an entry of a type the analyzer cannot read, or with `new S()` whose `f` writes the list, still give `TimeWithZone | Time`.
