---
title: "Count a held require as a load of a concern"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12137
claim: "2026-12-31T22:51:36Z"
assignee: "count-a-held-require-as-a-load-of-a-concern"
blocked-by: null
closed-reason: null
---

## Context

`loadedModules` (`packages/activerecord-cli/lib/type-virtualization/included-calls.ts`) finds the places that load a concern without a readable `include`, so that a model which does not visibly include it keeps `TimeWithZone | Time`. It sees `require(...)`, `module.require(...)`, `import x = require(...)` and any use of `createRequire`. It does not see a `require` held in a variable:

```ts
const r = require;
mix(User, r("../app/models/post/acc.js").Acc);
```

`User` is then exactly `TimeWithZone` in `trails-tsc` and in the editor plugin, though it includes the concern. Rails runs the `included` hook for every class that includes the concern, however it was loaded: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129-140`. Found in review of trails#12113.

## Acceptance criteria

- A `require` that is held or passed on and not called directly (`const r = require`, `f(require)`, `{ load: require }`) counts as a load of an unknown module, as `createRequire` does, so the other models keep `TimeWithZone | Time` in both tools.
- A property, option key or binding named `require` (`{ require: true }`, `const require = createRequire(u)`) and `require.resolve(...)` do not count.
- Each has a row in "types a model that includes no concern beside one included through %s" in `transitive-extends-walker.trails.test.ts`.
