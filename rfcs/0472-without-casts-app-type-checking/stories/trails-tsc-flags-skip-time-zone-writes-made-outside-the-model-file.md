---
title: "trails-tsc flags skipTimeZoneConversionForAttributes writes made outside the model file"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12049
claim: "2026-12-30T00:45:32Z"
assignee: "trails-tsc-flags-skip-time-zone-writes-made-outside-the-model-file"
blocked-by: null
closed-reason: null
---

## Context

Rails reads `skip_time_zone_conversion_for_attributes` at runtime, so a write made anywhere counts (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69,83-88`, `create_time_zone_conversion_attribute?`).

`trails-tsc` reads it statically. `readSkipAssignments` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:493`) sees only writes in the model's own file that name the member. From the code, three kinds of write leave the column typed `TimeWithZone` with no flag, although the runtime value is unconverted:

- `Post.skipTimeZoneConversionForAttributes = [...]` in another file, such as an initializer
- an indirect write: `Object.assign(Post, { skipTimeZoneConversionForAttributes: [...] })`, or a change through a variable that holds the array
- a package parent that sets the list in a static block, since its `.d.ts` records nothing

Left as documented limits by trails#12034. Converged shape: the declared type agrees with the runtime list, and where the list cannot be read it is `TimeWithZone | Time` (the existing `dynamic` arm, `packages/activerecord-cli/lib/type-virtualization/synthesize.ts:426-427`).

## Acceptance criteria

- [ ] A write in another file of the program is read or flagged `dynamic` for that model and its descendants
- [ ] `Object.assign` onto the model with this key is read or flagged
- [ ] A package parent can publish its list in its `.d.ts` (for example a declared literal tuple type) and the walker reads it
- [ ] Virtualize tests cover each shape and fail on the code of trails#12034
