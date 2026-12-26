---
title: "extend-of-a-reopenable-module-sees-later-methods"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/include.ts:2279` (`extend`). `include` of a module marked `reopenable` sees a method that `rbModDefineMethod` adds to the module later; `extend` of the same module does not. MRI resolves both through the module's method table (`vendor/ruby/v3.3.11/eval.c`, `rb_extend_object`, is an include into the singleton class).

```ts
const M = {
  hi() {
    return 1;
  },
};
Object.defineProperty(M, reopenable, { value: true });
class A {}
class B {}
include(A, M);
extend(B, M);
rbModDefineMethod(M, "late", () => 2);
new A().late; // a function
B.late; // undefined; MRI: a method
```

## Acceptance criteria

- [ ] `B.late` answers in the example above, and a method redefined on the module replaces the one the extended object answers with, unless the object defines its own.
- [ ] `extend` of a module that is not `reopenable` costs what it does today.
