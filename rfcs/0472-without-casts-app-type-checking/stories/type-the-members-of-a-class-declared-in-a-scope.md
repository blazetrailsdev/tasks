---
title: "type-the-members-of-a-class-declared-in-a-scope"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12137
claim: "2026-12-31T22:51:36Z"
assignee: "count-a-held-require-as-a-load-of-a-concern"
blocked-by: null
closed-reason: null
---

## Context

`readScopeReturns` (`packages/activerecord-cli/lib/type-virtualization/walker.ts`, `typeOfClass`) types a class declared inside a scope's function only when the class has no members of its own: it is then its base class, or `new () => object`. A class that declares any member is not read, so the scope returns `any`:

```ts
this.scope("by", function () {
  class L {
    run() {
      return 1;
    }
  }
  return new L();
});
```

Rails returns whatever the block returned: `_exec_scope(...) || self` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`). Found in review of trails#12113.

## Acceptance criteria

- An instance of a class declared in the scope's function has the members the class declares: methods by their return forms, fields by their type or initializer, getters by their value. `.run()` above is `number`.
- Members inherited from a base class are kept, and one the class overrides has the class's type.
- The class itself has its static members, in `return L` and `return L.s()`.
- A member that cannot be read is `unknown`, and the emitted text has no type error.
- Each has a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`, for `trails-tsc` and the editor plugin.
