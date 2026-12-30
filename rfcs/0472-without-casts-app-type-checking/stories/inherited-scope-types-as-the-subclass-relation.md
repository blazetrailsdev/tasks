---
title: "inherited-scope-types-as-the-subclass-relation"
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

A scope declared on a parent model does not type on a subclass's relation, and
on the subclass itself it answers the parent's relation. `scopeLine`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:812`) emits
`this: Relation<Parent, boolean> | CollectionProxy<Parent>` and returns
`Relation<Parent>`. `Relation` is not assignable across inheritance once the
subclass adds an attribute.

Probed with trails-tsc: `Zpar` declares `scope("zfresh")`, `Zkid extends Zpar`
adds an attribute. `Zkid.all().zfresh()` is TS2684, and
`const b: Relation<Zkid> = Zkid.zfresh()` is TS2322.

Rails defines the scope as a singleton method that subclasses inherit, and
scopes from the receiver (`all`), so it answers the subclass's relation
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154`,
`scope`). trails#12027 fixed the same gap for plain class methods in
`renderClassMethod` in the same file, with `this: { _take?: Record | null }`.

## Acceptance criteria

- `Subclass.all().inheritedScope()` and an association proxy of the subclass
  typecheck where the subclass has its own attribute, and answer
  `Relation<Subclass>`.
- `Subclass.inheritedScope()` answers `Relation<Subclass>`.
- The same holds for enum scopes and their `not` forms.
- Cases in `packages/activerecord/virtualized-dx-tests/virtualized-patterns.test-d.ts`.
