---
title: "trails-tsc-reads-an-angle-bracket-cast-as-a-cast"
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

`isWrapped` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:625-634`) names the syntax the analyzer looks through: parentheses, `as`, `satisfies` and `!`. It leaves out `TypeAssertionExpression`, the `<any>o` form of a cast. So a write through one is missed in `trails-tsc` and the editor plugin, though it changes the list that `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads.

With `S#f` writing the list and `Logs#f` only logging, in a linked file, this leaves Post's column `TimeWithZone`:

    const o: any = { s: new Logs() };
    (<any>o).s = new S();
    o.s.f(Post);

`(o as any).s = new S()` gives `TimeWithZone | Time` since trails#12150. Main before it misses both.

## Acceptance criteria

- [ ] The form above gives `TimeWithZone | Time` for Post and leaves User exact in both tools, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] `isWrapped`, `unwrapped` and `wrapping` treat `<T>x` as they treat `x as T`, for both TypeScript versions they accept.
