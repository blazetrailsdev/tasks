---
title: "trails-tsc-reads-service-classes-as-fast-as-before-instances"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

Finding the calls that may change a model's `skipTimeZoneConversionForAttributes` (read at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`) takes longer since trails#12125 follows instances, constructors and inherited methods. Measured outside vitest on generated apps whose service classes take a model in the constructor, `trails-tsc` and the editor plugin together, one run each:

| App                                                           | trails#12125 | main before it |
| ------------------------------------------------------------- | ------------ | -------------- |
| 80 independent services, one list write                       | 1.8 s        | 0.9 s          |
| 60 services calling each other in a ring, one list write      | 2.9 s        | 1.9 s          |
| 80 services sharing a base, calling as a tree, one list write | 3.7 s        | 1.2 s          |
| The same tree, with a list write in every service             | 7.7 s        | 1.7 s          |

The editor plugin runs this while someone types. The walk is `nodesFrom` (`readAccesses`, `enterCalled`) in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` and `flowOver` in `value-flow.ts`. It already visits each class and access once, and no single function stood out as the cost.

`trails-tsc-reads-each-function-once-for-a-skip-list` covers the repeated passes over functions; do that first and measure again.

## Acceptance criteria

- [ ] Each app above is read within 1.5 times the "main before it" figure, measured outside vitest on an idle machine against that commit.
- [ ] No column's type changes: every case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` still passes.
