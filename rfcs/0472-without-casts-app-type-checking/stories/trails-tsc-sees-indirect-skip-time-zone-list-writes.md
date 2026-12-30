---
title: "trails-tsc sees skipTimeZoneConversionForAttributes writes made through apply, defineProperty and computed keys"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12063
claim: "2026-12-30T04:45:46Z"
assignee: "trails-tsc-follows-skip-time-zone-lists-across-imports"
blocked-by: null
closed-reason: null
---

## Context

`readSkipListWrites` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:765`, added by trails#12049) finds writes to `skipTimeZoneConversionForAttributes` by reading the source. Rails reads the list at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69,83-88`), and an in-place change reaches every class holding the same array (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/class/attribute.rb:47-50`). These writes are not seen, so a datetime column stays `TimeWithZone` though the value is a `Time` (`x` is the list):

- `Array.prototype.push.apply(Post.x, [...])`, `[].push.call(Post.x, "sent_at")`, and `const { push } = l; push.call(l, "sent_at")`: `isMutation` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:631`) looks only at the method's own receiver.
- `Object.assign(Post.x, ["sent_at"])`: the target is the list, not the class.
- `Object.defineProperty(Post, "x", { value: [...] })` and `Reflect.set(Post, "x", [...])`.
- `const K = "x"; Post[K] = [...]`.
- `function f(this: any) { this.x = []; } f.call(Post);`.
- a list passed to an imported function that changes it.
- `Object.assign(Post, attrs)` with `attrs` imported, or returned by an imported function: `readAssignedList` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:741`) returns `undefined` when no linked node names the list.
- a model named inside a parenthesized, intersection or constructor type, each with `k.x = []`: `k: Class<(Post | User)>`, `k: Class<Post & Foo>`, `k: new () => Post`. The `TypeReference` check in `add` (inside `readSkipListWrites`) looks only one union up.

Converged shape: each one gives the type Rails' run-time list implies, `TimeWithZone | Time` where the value cannot be read, on every model that shares the list.

## Acceptance criteria

- Each write above, made in another file, types the model's datetime columns as `TimeWithZone | Time` in both `trails-tsc` and the editor plugin, with a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`. For the imported function, only where its body is in the program and changes the parameter in place.
- `Object.assign(Post, attrs)` is flagged when the type or source of `attrs` in the program has the key, and not otherwise.
- A list that is only read still changes no column.
