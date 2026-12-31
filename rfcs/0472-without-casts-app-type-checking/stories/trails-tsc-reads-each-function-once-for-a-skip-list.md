---
title: "trails-tsc reads each function once for a skip list"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12098
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

Checking whether another file's functions change a `skipTimeZoneConversionForAttributes` list grows faster than the code it reads. `isChangedLater` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` repeats its passes until nothing new is held, and each pass walks every reachable function again (`isStoredBy`, `isHeld`, `nodesIn`). The trails#12081 review measured, for one call and both tools together, at commit `b6663973ce`:

| Functions in the other file                | #12081 | main before it |
| ------------------------------------------ | ------ | -------------- |
| 16 that can each return any other's result | 3.3s   | 0.4s           |
| 25, same shape                             | 13.9s  | 0.7s           |
| 100 in a ring, each with a short body      | 18.1s  | 2.6s           |

A later commit of that PR runs `isStoredBy` once per pass instead of each time a name is added. Separately, a file that repeats `const l = Post.x; a.push(l); log(l);` 80 times inside an app, where links to other files are followed, took 9.7s, against 7.7s before the PR. The editor plugin runs this while someone types. The list is read at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- Each function's calls, assignments and returned values are collected once per program, not once per pass.
- The 25-function and 100-function shapes above, and the 80-repeat file, each read in under a second, measured outside vitest on an idle machine.
- No column's type changes: every case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` still passes.
