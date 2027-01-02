---
title: "trails-tsc reads a generic alias of an intersection or a labelled tuple"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. Whether a receiver may run such a write depends on the classes its annotation names.

Since trails#12193 `expanded` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` reads an alias by the classes it names and is given. It has arms for a union, a list, a plain tuple, a `readonly` list, a primitive and a reference. It has none for an intersection or for a labelled, optional or rest tuple member, so it returns `undefined`, the alias counts as unread, and the column widens.

With `Logs#f` only logging, each form below types Post's column `TimeWithZone | Time`. It was `TimeWithZone` before trails#12193, and still is when the same type is written without the alias:

    type A<T> = T & { n: number }; const s: A<Logs> = make(); s.f(Post);
    type A<T> = [a: T, b: T]; const l: A<Logs> = make(); l[0].f(Post);
    type A<T> = [T, T?]; const l: A<Logs> = make(); l[0].f(Post);
    type A<T> = [T, ...T[]]; const l: A<Logs> = make(); l[0].f(Post);

An intersection is at least each of its members, so one member that names a class is enough to read it. A union needs every member read.

## Acceptance criteria

- [ ] Each form above leaves Post `TimeWithZone`, in `trails-tsc` and the editor plugin, with a row in the "only reads changes no column" table of `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with an unread type such as `App`, or with `S`, whose `f` writes the list, in place of `Logs` still give `TimeWithZone | Time`.
