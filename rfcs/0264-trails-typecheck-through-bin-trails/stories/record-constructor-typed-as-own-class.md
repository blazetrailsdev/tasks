---
title: "record-constructor-typed-as-own-class"
status: blocked
updated: 2026-11-30
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-11-30T18:57:23Z"
assignee: "openapi-components-keyed-on-real-serialized"
blocked-by: "upstream microsoft/TypeScript#3841: an instance type cannot reach its class's static side, so constructor cannot be typed as the subclass without a per-model declaration"
closed-reason: null
---

## Context

`asjson-absent-root-honors-include-root-in-json` needs the static value of a
model's `includeRootInJson` at an `asJson()` call with no `root`
(`vendor/rails/v8.0.5.2/activemodel/lib/active_model/serializers/json.rb:96-106`
reads `self.class.include_root_in_json`). An instance reaches its class only
through `constructor`, and `packages/activerecord/lib/base.ts` declares
`constructor: typeof Base` in the merged `interface Base`, so every model's
`this["constructor"]` is `typeof Base` and the flag is always
`boolean | string`. `SerializedJsonRecord<S, O>`
(`packages/activerecord/lib/serialization.ts`) cannot read a subclass's
`static override includeRootInJson = true as const`.

TypeScript cannot type `constructor` as the subclass by itself
(microsoft/TypeScript#3841), but a generated declaration does it: checked on
TS 5.9, `declare ["constructor"]: typeof Post` in the class body (or a merged
`interface Post { constructor: typeof Post }`) types `p.constructor.includeRootInJson`
as `true`, and `T["constructor"]` for `T extends Base` resolves to `typeof Post`.
Re-check on the TS 7 API the virtualizer uses. A program that is not
virtualized (plain `tsc`, the editor's ts-plugin, which handles views only)
still sees `typeof Base`; that is out of scope here.

## Acceptance criteria

- [ ] A model instance's `constructor` is typed as its own class (for example
      `post.constructor` is `typeof Post`), without a declaration the user
      writes: the model virtualizer
      (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`)
      emits `declare ["constructor"]: typeof <Model>;` into each model, beside
      the `declare` members it already synthesizes.
- [ ] `SerializedJsonRecord<S, O>` reads a subclass's
      `static override includeRootInJson = true as const` through
      `this["constructor"]` in a virtualized program.
- [ ] `examples/twelve-dollar-server` and the workspace typecheck.
