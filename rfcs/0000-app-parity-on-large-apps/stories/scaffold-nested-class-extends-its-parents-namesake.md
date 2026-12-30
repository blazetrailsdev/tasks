---
title: "scaffold writes a nested class that extends its parent's class of the same name"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity]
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
```

`use` (`packages/app-parity/lib/scaffold.ts:261`) builds a namespace name from the file name and checks it against the file's own names, not
against what is already imported. Every policy with a `Scope` fails to compile with `Duplicate identifier`, and
parity still counts it as fully ported.

## Acceptance criteria

- [ ] The namespace import gets a name that no other import and no class of the file has.
- [ ] The generated `Scope` extends the exported `Scope` of the parent's file.
- [ ] The scaffold of the policy above type-checks and loads.
- [ ] The generated class is found by `@blazetrails/pundit`'s policy scope lookup, or the PR files a story that says what the lookup needs.
