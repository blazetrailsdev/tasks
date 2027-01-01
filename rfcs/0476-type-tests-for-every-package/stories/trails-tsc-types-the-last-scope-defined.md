---
title: "trails-tsc types the last scope defined"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12167
claim: "2027-01-01T15:26:10Z"
assignee: "trails-tsc-resolves-a-macros-class-through-its-import"
blocked-by: null
closed-reason: null
---

## Context

`scope` defines the class method each time it is called (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:174` and `:180`, `singleton_class.define_method(name)`), so the last definition wins, a superclass's included. `trails-tsc` keeps the first instead. Both cases were found in review of trails#12124 and are the same on main before it.

- **A superclass's static member wins over a subclass's scope.** With `static withRichTextBody(id: number) {}` on `Post` and `this.hasRichText("body")` on `Draft` in the same file, `Draft` gets no declaration. `declaredStaticNames` starts from the superclass's static members (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:92`), and the loop over the calls skips every name in it (`:178`).
- **The first of two scopes in one class wins.** With `this.hasRichText("body")` and then `this.scope("withRichTextBody", (rel, id: number) => rel)`, the macro's type with no arguments is kept. `has_rich_text` calls plain `scope` (`vendor/rails/v8.1.4.1/actiontext/lib/action_text/attribute.rb:90-91`), so the later one redefines it. `generateRelationMethod` (`:127`) keeps the first relation method in the same way.

## Acceptance criteria

- A scope declared on a subclass, by `scope` or by a registered macro, is declared over a static member of its superclass, in one file and across files.
- Of two scopes of one name in a class, the last one gives the type, on the class and on its relations.
- A macro that returns `unlessDefined`, as `aasm` does, still leaves its scope out in both cases (`vendor/aasm/v6.0.0/lib/aasm/persistence/base.rb:72`).
- Tests in `packages/activerecord-cli/test/type-virtualization/virtualize.trails.test.ts` cover each case and fail without the change.
