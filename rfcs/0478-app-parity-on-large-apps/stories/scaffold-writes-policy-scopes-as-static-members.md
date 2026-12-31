---
title: "scaffold writes a nested class that its owner's subclasses override as a static member"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity]
deps: [parity-scores-classes-held-in-static-members, app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12114
claim: "2026-12-31T12:59:46Z"
assignee: "app-parity-reads-rake-tasks"
blocked-by: null
closed-reason: null
---

## Context

The usual Pundit policy:

```ruby
class BookPolicy < ApplicationPolicy
  class Scope < ApplicationPolicy::Scope
    def resolve = scope.all
  end
end
```

is scaffolded as

```ts
import { ApplicationPolicy } from "./application-policy.ts";
import * as ApplicationPolicy from "./application-policy.ts";

export class BookPolicy extends ApplicationPolicy {}

export class Scope extends ApplicationPolicy.Scope {
```

- It does not compile: `Duplicate identifier`. `use`
  (`packages/app-parity/lib/scaffold.ts:261`) builds a namespace name from the file name
  and checks it against the file's own names, not against what is already imported.
- It would not work if it did. `PolicyFinder#scope`
  (`packages/pundit/lib/policy-finder.ts:27`) looks up `BookPolicy::Scope`, so the class
  has to be on `BookPolicy`. The settled form is
  `static Scope = class extends ApplicationPolicy.Scope` (`packages/pundit/README.md:97`).

## Acceptance criteria

- [ ] A nested class is written as `static Name = class …` when an ancestor or a
      descendant of its owner nests a class of the same name. Both sides of the pair are
      written so.
- [ ] Any other nested class stays a top-level export, as today.
- [ ] A namespace import gets a name that no other import and no class of the file has.
- [ ] The scaffold of the policy above type-checks, and a test finds the scope through
      `PolicyFinder`.
- [ ] A port whose file already exists is not changed: a new subclass of a top-level
      exported `Scope` still imports and extends that one, and type-checks.
