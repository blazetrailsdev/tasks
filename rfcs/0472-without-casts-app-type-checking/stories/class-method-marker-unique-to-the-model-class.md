---
title: "A relation tells same-named models apart by class, with a marker no record exposes"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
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

Converged shape: emit the marker as a protected class member, which TypeScript
matches by declaration, in place of both branches at `synthesize.ts:217-219`:

    out.push(`${INDENT}declare protected ${nominal}: void;`);

The reviewer of trails#12027 patched the built file this way: both faults went,
a child still reached its parent's static, and the existing cases passed. Only
one load order was tried. The fixture
`packages/activerecord-cli/test/type-virtualization/fixtures/26-class-methods/expected.ts`
changes with it.
Both were found in review of trails#12027.

## Acceptance criteria

- Two models of one class name in different modules, one having all the other's
  members, each answer their own class method through a relation, in either load
  order.
- The marker is not a callable member of a record.
- A subclass still reaches its parent's class methods, and an override still
  answers the subclass's type.
- Cases under `packages/activerecord/dx-tests/virtualized/`.
