---
title: "trails-tsc-follows-a-model-handed-over-beside-an-instance"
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

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. A package function that takes an instance and a model may set or call any member of the instance with that model:

    import { app } from "pkg";
    class Q { set model(k: any) { k.x = []; } }
    app.fill(new Q(), Post);

Since trails#12150 Post's column is `TimeWithZone` here. Before it, both tools gave `TimeWithZone | Time`, so this is a regression. With an ordinary method, `class Q { model(k: any) { k.x = []; } }`, the column is `TimeWithZone` before and after it.

The setter branch of `visitArguments` (`packages/activerecord-cli/lib/type-virtualization/value-flow.ts:658-672`) follows named writes and the calls `assignsTo` (`module-links.ts:612`) returns, and nothing else.

## Acceptance criteria

- [ ] When an instance goes to code the analyzer cannot read, the other arguments of that call count as passed to its setters and its methods. Both forms above give `TimeWithZone | Time` for Post and leave User exact, in `trails-tsc` and the editor plugin.
- [ ] `app.fill(new Q(), Post)` stays exact when no member of `Q` writes the list.
- [ ] Each form has a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
