---
title: "type-a-scope-whose-class-comes-from-a-call-or-a-holder"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

A scope answers the relation its body returns: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154-188` and `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`. trails#12125 types `this.scope("authors", () => User.where())` on `Post` as `Relation<User>`. These bodies are still typed as the receiver's relation:

- `() => pick().where()`, with `pick()` returning `typeof User`. `readScopeReturns` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` does not re-read the relation from a class a call returns, since doing so for every link of a chain doubles the type's text.
- When `User` declares no members, so that it has the same structure as `Base`: `() => { const { User: V } = ns; return V.where(); }`, `() => ns["User"].where()`, `() => holder.user.where()` and `() => admins()` with `admins(): Relation<User>`. `scopeLine` in `packages/activerecord-cli/lib/type-virtualization/synthesize.ts` tells such a model from `Base` only by a class name found in the type's text.

## Acceptance criteria

- [ ] Each scope above, on `Post`, is typed `Relation<User>` on the class and on a relation, in `trails-tsc` and in the editor plugin. The last four hold with and without members on `User`.
- [ ] A scope returning its own model's relation keeps the receiver's class and record type.
- [ ] Each has a case in "types a scope that returns another model's relation as that relation" in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
