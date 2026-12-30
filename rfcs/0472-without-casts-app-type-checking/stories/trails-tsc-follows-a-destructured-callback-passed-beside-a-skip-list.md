---
title: "trails-tsc follows a destructured callback passed beside a skip list"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` types a time column as `TimeWithZone | Time` when a write to `skipTimeZoneConversionForAttributes` can turn conversion off for it. Rails reads that list at `activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69` (`class_attribute :skip_time_zone_conversion_for_attributes`) and `:83-88` (`create_time_zone_conversion_attribute?`), so any later change to the list counts, wherever it is made.

`isChangedLater` in `packages/activerecord-cli/lib/type-virtualization/value-flow.ts` misses a change made by a callback that was destructured and then handed, beside the list, to a function it cannot read:

```ts
import { run } from "./run.js";
const { f } = {
  f: (k) => {
    k.push("sent_at");
  },
};
run(Post.skipTimeZoneConversionForAttributes, f);
```

`holdCallbacks` asks `functionsOf(f)`, which does not follow a destructured name to its function, so the parameter `k` is never held. The type is then narrower than what the app can read. trails#12060 found it by comparing 9,472 generated writes with the name matching it replaced; these are the only 4 that differ, all of this form (arrow and function expression, at top level and inside a function).

## Acceptance criteria

- The form above types `Post`'s time columns as either time, whether the callback is an arrow or a function expression.
- `functionsOf` resolves a destructured name, or `holdCallbacks` treats a callback it cannot resolve as one that may change the list, as `isHiddenFunction` does for a callee.
- A row in `transitive-extends-walker.trails.test.ts` covers it and fails without the fix.
