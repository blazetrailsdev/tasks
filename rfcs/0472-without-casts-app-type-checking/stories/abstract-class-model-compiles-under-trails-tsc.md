---
title: "abstract-class-model-compiles-under-trails-tsc"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

A model declared with TypeScript's `abstract` keyword does not compile under
trails-tsc. The virtualizer emits `constructor: typeof <Model>` on the model's
interface (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:190`),
and `Base` declares `constructor: typeof Base`
(`packages/activerecord/lib/base.ts:1703`). An abstract constructor type is not
assignable to a concrete one.

Probed in `packages/activerecord/virtualized-dx-tests`:

    export abstract class App extends Base { static { this.abstractClass = true; } }
    export class Leaf extends App { static { this.attribute("reason", "string"); } }

`App` is TS2415 and `Leaf` is TS2430, both on the types of `constructor`.
trails#12023 made the class macros accept an abstract receiver, but its type
test (`packages/activerecord/dx-tests/abstract-class.test-d.ts`) is not
virtualized, so it does not reach this.

Rails lets any model be abstract through `abstract_class`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/inheritance.rb:56-78`).

## Acceptance criteria

- An `abstract class` model and a concrete subclass of it typecheck under
  trails-tsc, and `record.constructor` on the subclass is still the subclass.
- A case for it in
  `packages/activerecord/virtualized-dx-tests/virtualized-patterns.test-d.ts`.
