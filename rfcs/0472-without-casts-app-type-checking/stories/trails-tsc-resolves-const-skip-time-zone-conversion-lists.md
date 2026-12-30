---
title: "trails-tsc resolves const skipTimeZoneConversionForAttributes lists"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12049
claim: "2026-12-30T00:45:32Z"
assignee: "trails-tsc-flags-skip-time-zone-writes-made-outside-the-model-file"
blocked-by: null
closed-reason: null
---

## Context

Rails evaluates `skip_time_zone_conversion_for_attributes`, so a list held in a constant works like a literal (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`).

`readSkippedAttributes` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:563`) sets `dynamic` for a const reference or a computed element (`walker.ts:573,594`). `synthesize.ts:426-427` then types every datetime column of the model `TimeWithZone | Time`. That is sound but wider than the runtime type, so the app needs casts, which RFC 0472 exists to remove. Left this way by trails#12034.

Converged shape: `const SKIPPED = ["written_on"]; ... = [...SKIPPED]` types columns exactly as the inline literal does.

## Acceptance criteria

- [ ] A same-file `const` array of string literals is resolved, used directly, spread or through `.concat`
- [ ] A same-file `const` string used as an element is resolved
- [ ] A `const` that is changed in place, a `let`, or an import that cannot be read stays `dynamic`
- [ ] Virtualize tests cover each shape
