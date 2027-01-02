---
title: "tse-untyped-type-literal-member-named-yield-is-rewritten"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12192
claim: "2027-01-01T22:59:35Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12179, and on `main` before it.

1. A type-literal member named after a flow read, with no written type, is rewritten and does not parse in `compileJs` or `virtualizeTse`: `nope as { yield<T>(): T }`, `nope as { yield() }` and `nope as { yield }`. `isPropertyName` in `packages/tse-compiler/lib/emit-js.ts` accepts a type literal's member only by the `:` after it. ERB keeps an output tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`).
2. `<%= take({ yield }) %>` virtualizes to `take({ yield: context.yield() })`. The key maps to the name, but the call maps to an empty span after it. `insertionRuns` in `packages/trails-tsc/lib/plugins/tse.ts` would have to map two emitted runs to one name, and `tsePosition` (`packages/tsc-core/lib/tse-position.ts:22-35`) clamps a position to the next segment's source column, which empties the key's span. Rails maps an error's columns through the tag's tokens (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:43-63`, `translate_location`).
3. A decorator with type arguments on the member's own line loses the member's name: `new (class { @dec<string>() contentFor(a) {} })()` does not parse in either emitter, and the same class with `yield() {}` does not in async `compileJs`. `MEMBER_MODIFIERS_RE` in `packages/tse-compiler/lib/emit-js.ts` allows no `<…>` after the decorator's name.

The converged shape is `add_expression`'s: a member's name is emitted as the author wrote it.

## Acceptance criteria

- `@dec<string>()` before a member named `yield` or `contentFor` keeps the member's name in both emitters.
- The three type-literal tags parse and keep their members' names in both emitters.
- In `take({ yield })` and `take({ yield, a })`, the spans of the key and of `context.yield()` both cover the name.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/plugins/tse.test.ts`, and fail on `main`.
