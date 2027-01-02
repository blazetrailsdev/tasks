---
title: "trails-tsc follows the entries given to a new Map"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. Since trails#12193 an unread item written into a typed list is taken for the list's item type. `listType` and `typeAround` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` find that type from a declaration, an assignment, a property, an outer list or a call such as `m.set(k, v)`.

They do not follow the entries given to a collection's constructor. With `Logs#f` only logging, this types Post's column `TimeWithZone | Time`, where the same item given by `m.set("a", [make()])` leaves it `TimeWithZone`:

    const m: Map<string, Logs[]> = new Map([["a", [make()]]]); m.get("a")![0].f(Post);

An entry of a `Map` is a pair, so the list around it has the `Map`'s key and item type by position. An entry of a `Set` has its item type.

## Acceptance criteria

- [ ] The form above, and the same with `new Set([[make()]])` on a `Set<Logs[]>`, leave Post `TimeWithZone`, in `trails-tsc` and the editor plugin, with a row in the "only reads changes no column" table of `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with `App[]`, a type the analyzer cannot read, or with a readable `new S()` whose `f` writes the list, still give `TimeWithZone | Time`.
