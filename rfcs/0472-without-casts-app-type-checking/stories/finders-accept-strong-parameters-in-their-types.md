---
title: "finders-accept-strong-parameters-in-their-types"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

Ruby hands strong parameters straight to a finder: `relation.find_by(params)` and `relation.find_or_initialize_by(params)` go through `where`, which accepts them (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1643`, `sanitize_forbidden_attributes(opts)`). In trails the types refuse them: `findOrInitializeBy(attributes: Record<string, unknown>)` (`packages/activerecord/lib/relation.ts:1096`), and `findBy` as an app sees it.

`examples/chat/app/controllers/users/push-subscriptions-controller.ts:18` and `:43` therefore cast `this.pushSubscriptionParams() as never`. Without the casts:

- `findOrInitializeBy`: TS2345 "Argument of type 'Parameters<Record<string, unknown>>' is not assignable to parameter of type 'Record<string, unknown>'. Index signature for type 'string' is missing".
- `findBy`: TS2769 "No overload matches this call".

## Acceptance criteria

- [ ] `findBy`, `findByBang`, `findOrInitializeBy`, `findOrCreateBy`, `findOrCreateByBang` and `where` accept an `ActionController.Parameters` on a relation, an association and a model class, with a type test in `packages/activerecord/dx-tests`. No method is added and nothing changes at run time.
- [ ] Both casts are gone from `push-subscriptions-controller.ts`, and `pnpm examples:typecheck` passes.
