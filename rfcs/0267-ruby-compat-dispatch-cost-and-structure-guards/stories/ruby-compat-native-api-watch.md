---
title: "Preflight watch: red when the JS lib gains a native API a ruby-compat helper stands in for"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: ["ruby-compat", "parity"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11080
claim: "2026-12-04T01:46:35Z"
assignee: "core-classes-seat-themselves-on-top-level"
blocked-by: null
closed-reason: null
---

## Context

`regexpEscape`'s receipt (`packages/ruby-compat/lib/regexp.ts:3-16`) justifies the port with "JS has no `RegExp.escape`". Node 24 added one, and the repo runs Node 26, so the claim went stale silently. The same can happen to any helper that stands in for an API JS later gains: `Map.groupBy` / `Object.groupBy` (`groupBy`), `Array.prototype.toSorted`, `Set.prototype.union` / `.difference` (`union`), `Iterator.prototype.map` / `.filter` / `.take` / `.drop` / `.flatMap` (Enumerable helpers on iterators), `Promise.withResolvers`, `Array.fromAsync`, `Uint8Array.fromBase64` / `.toBase64` (`Base64`), `Math.sumPrecise` (`sum`).

## Acceptance criteria

- Add a declared table mapping a ruby-compat export to the native API it shadows (or `@nativeForm`'s target, if story `ruby-compat-native-form-tag` has landed), e.g. `regexpEscape → RegExp.escape`, `groupBy → Map.groupBy`.
- Add a Preflight test that resolves each native API against the TypeScript lib the repo compiles with (`lib` in the root tsconfig) and against the running Node. When an entry becomes available it reds once, naming the helper, so the helper is re-checked: the native form is either credited and swept, or recorded as `@nativeForm none` because its semantics differ (as with `RegExp.escape`'s hex escapes). An acknowledged entry is recorded in the table and stops the red.
- Seed the table with the APIs above. `RegExp.escape` is already available and acknowledged by story `regexp-escape-receipt-and-string-use-sites`.
