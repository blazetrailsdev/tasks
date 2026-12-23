---
title: "ruby-compat: a class held in a static property is named Owner::Name"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-framework
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:36Z"
assignee: "static-nested-classes-take-their-owners-path"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 6. Ruby names a nested class after its owner
(`vendor/ruby/v3.3.11/variable.c:3648-3668`). `constSet(Owner, "Scope", klass)` does
that in trails, but a class body does not. Reproduced at trails `86f4b799f8`:

```ts
class WikiPolicy {
  static Scope = class {};
}
constSet(TopLevel, "WikiPolicy", WikiPolicy);
rbModName(WikiPolicy.Scope); // "Scope"; Ruby answers "WikiPolicy::Scope"
```

The Zeitwerk port seats every app class with `constSet`
(`packages/zeitwerk/lib/cref.ts:60`), so that is a natural place to name the nested
ones.

## Acceptance criteria

- [ ] After a class is seated, `rbModName` answers `Owner::Name` for a class in one
      of its own capitalised static properties, at any depth.
- [ ] An inherited static keeps its first owner's name: with no `Scope` of its own,
      `FooPolicy.Scope` is `ApplicationPolicy::Scope`.
- [ ] Only a class whose own `name` equals the property's is named, so
      `static Scope = class {}` is and `static Model = Post` is not.
- [ ] The path is temporary, so a later seat of the class replaces it. That covers
      `static Post = Post`, which JS cannot tell from a class defined there. (A
      plain `constSet(Owner, …)` gives a permanent path, which `TopLevel` does not
      overwrite, so it cannot be used as it is.)
- [ ] Both statics are tested with the policy seated before `Post` and after it.
      `Post` is named `Post` in the end each time.
- [ ] Static getters are not called while naming.
- [ ] A test covers a class loaded by the autoloader from `app/`.
