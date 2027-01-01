---
title: "scaffold writes an action named new as a method, not a constructor"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

For `class BooksController; def new; end; end`, `trails-parity scaffold` writes

```ts
constructor() {
  super(...([] as unknown as ConstructorParameters<typeof ApplicationController>));
  throw new NotImplementedError("app/controllers/books_controller.rb:2");
}
```

so the controller cannot be constructed and none of its actions can run. The candidates for
`new` are `["constructor", "new"]` (`packages/app-parity/lib/conventions.ts:233`), and `named`
in `packages/app-parity/lib/scaffold.ts` takes the first. The score accepts a `new()` method,
which is what the example apps write (`examples/chat/app/controllers/users-controller.ts:17`).

## Acceptance criteria

- [ ] An instance method `new` is scaffolded as `new()`, in a controller and in any other class.
- [ ] `initialize` is still the constructor.
- [ ] A port that writes `new()` still scores, and a scaffolded controller with a `new`
      action can be constructed.
