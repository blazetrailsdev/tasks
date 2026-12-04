---
title: "ruby-compat: rbModDefineMethod writes through to a reopenable module's includers"
status: draft
updated: 2026-12-04
rfc: "0000-reopenable-modules"
cluster: mechanism
packages: ["ruby-compat"]
deps: [ruby-compat-reopenable-module-mark]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 3. `rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts:155`,
`rb_mod_define_method`, `vendor/ruby/v3.3.11/proc.c:2325`) takes a class
receiver only and writes one prototype.

## Acceptance criteria

- [ ] A plain-object-module arm: defines `mid` on the module object.
- [ ] For a reopenable module, defines `mid` on every live recorded prototype unless it has its own `mid` other than the module's previous copy.
- [ ] `super` seated with `rbSeatSuper`; dead refs pruned; `rbClearMethodCache()` once per call.
- [ ] Tests: own method kept, previous module copy replaced, GC'd includer pruned, later include copies the new member.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/ruby-compat/test/include.test.ts packages/ruby-compat/test/method.trails.test.ts
```
