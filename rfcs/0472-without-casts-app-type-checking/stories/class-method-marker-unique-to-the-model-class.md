---
title: "A relation tells same-named models apart by class, with a marker no record exposes"
status: ready
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails-tsc marks each model that declares public static methods with a member
named after its class, `_isA<Model>(): void`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:217`), so that
a relation matches a class method of `RelationClassMethods` by inheritance and
not by shape. The marker has two faults:

- `User` and `Admin::User` share `_isAUser`. Where one has all the other's
  members and both declare `static search`, the relation takes whichever was
  loaded first: with `name` on `User` and `name`, `email` on `Admin::User`,
  `AdminUser.all().search("a")` is `Relation<User>` when `admin/user.ts` loads
  first, and reading `.email` is TS2339.
- `record._isAUiAction()` typechecks, and nothing defines it at run time.

Rails sends the method to the relation's own model:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/delegation.rb:117-130`
(`ClassSpecificRelation#method_missing`, `model.public_send`).

Converged shape: a marker unique to the class and not nameable on a record, for
example a `unique symbol` key the model's module does not export (not tried).
Both were found in review of trails#12027.

## Acceptance criteria

- Two models of one class name in different modules, one having all the other's
  members, each answer their own class method through a relation, in either load
  order.
- The marker is not a callable member of a record.
- A subclass still reaches its parent's class methods, and an override still
  answers the subclass's type.
- Cases under `packages/activerecord/dx-tests/virtualized/`.
