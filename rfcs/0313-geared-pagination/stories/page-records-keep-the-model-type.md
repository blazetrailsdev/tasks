---
title: "Page#records keeps the model type of the relation it paginates"
status: draft
updated: 2027-01-02
rfc: "0313-geared-pagination"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Page#records` loses the model type. `packages/geared-pagination/lib/page.ts` declares `type AnyRelation = Relation<any>` and returns it from `records()`. `lib/controller.ts` types `setPageAndExtractPortionFrom`'s `records` argument and return value as `any`, and `lib/recordset.ts` holds the relation as `AnyRelation` too. So a template that renders `this.page.records()` has no element type, and the trails-tsc OpenAPI plugin cannot document it.

trails#12208 worked around this in one controller, `examples/chat/app/controllers/autocompletable/users-controller.ts`:

```ts
declare page: { records(): Relation<User> } & Page;
```

`examples/chat/app/controllers/accounts-controller.ts` and `accounts/users-controller.ts` still declare a plain `page: Page`, so `accounts/edit.html.tse` and `accounts/users/index.turbo_stream.tse` read untyped records.

This is a types-only gap with no Ruby counterpart: the gem's `GearedPagination::Page#records` returns whatever relation the recordset was given. Runtime behavior, names and decomposition stay as they are.

## Acceptance criteria

- `Recordset` and `Page` carry the model type of the relation they were built from, so `Page<User>#records()` is `Relation<User>`. A bare `Page` still compiles.
- `setPageAndExtractPortionFrom` and `currentPageFrom` return the type of the relation passed in, instead of `any`.
- The three chat controllers declare `page: Page<User>`, and the intersection in `autocompletable/users-controller.ts` is gone.
- The OpenAPI schema of the chat autocomplete endpoint is unchanged, and `pnpm examples:typecheck` passes.
