---
title: "Methods of a class held in a static member are scored"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

trails writes a Ruby class nested in a class as a static member where something looks it
up on its owner. The README of `@blazetrails/pundit` has the usual policy:

```ts
export class BookPolicy extends ApplicationPolicy {
  static Scope = class extends ApplicationPolicy.Scope {
    resolve() {
      return this.scope.where({ published: true });
    }
  };
}
```

App parity reports `BookPolicy::Scope#resolve` as missing. `addClassLike`
(`packages/app-parity/lib/app-compare.ts:194`) records the static `Scope` and does not
read the members of the class it holds. A top-level `export class Scope`, which Pundit
never finds, scores as ported.

## Acceptance criteria

- [ ] The members of a class expression in a static member are read, with the owner
      `BookPolicy::Scope`, at any depth.
- [ ] The same holds for a class seated with `constSet(BookPolicy, "Scope", Klass)` in the
      same file.
- [ ] The policy above scores in full, and without its `Scope` it lacks
      `BookPolicy::Scope#resolve`.
- [ ] A top-level class still matches a nested Ruby class, as today: most nested classes
      are ported that way.
- [ ] The scores of writebook do not go down.
