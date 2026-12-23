---
title: "ruby-compat: a class held in a static property is named Owner::Name"
status: draft
updated: 2026-12-23
rfc: "0000-pundit-gem-port"
cluster: pundit-framework
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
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
- [ ] A class that already has a permanent path keeps it, so
      `static Model = Post` does not rename `Post`.
- [ ] Static getters are not called while naming.
- [ ] A test covers a class loaded by the autoloader from `app/`.
