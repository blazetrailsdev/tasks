---
title: "discard's callbacks and scopes type-check on a model"
status: done
updated: 2027-01-02
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["discard"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12175
claim: "2027-01-02T00:04:01Z"
assignee: "discard-callbacks-type-check-on-a-model"
blocked-by: null
closed-reason: null
---

## Context

```ts
import { Model } from "@blazetrails/discard";
export class Book extends ApplicationRecord {
  static {
    include(this, Model);
    this.beforeDiscard(":pack");
  }
}
```

works at runtime and is how the README of `@blazetrails/discard` declares a callback, but both
`tsc` and `trails-tsc` say that `beforeDiscard` does not exist on `typeof Book`. The methods
are declared on the module (`packages/discard/lib/model.ts`), and `include()` as a statement does
not change the type of the class. `@blazetrails/aasm` solves the same problem with
`trails.modelMacros` in its `package.json` and `packages/aasm/lib/model-macros.ts`.

## Acceptance criteria

- [ ] The example type-checks with trails-tsc for all six callbacks: `before`, `around` and
      `after`, of `Discard` and `Undiscard`.
- [ ] `Book.kept()`, `Book.discarded()` and `book.discard()` type-check on the same model.
- [ ] A model without the `include` is still refused the calls.
