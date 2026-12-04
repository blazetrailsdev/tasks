---
title: "ruby-compat: rbModDefineMethod writes through to a reopenable module's includers"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: mechanism
packages: ["ruby-compat"]
deps: [ruby-compat-reopenable-module-mark]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11109
claim: "2026-12-04T18:24:17Z"
assignee: "ruby-compat-reopenable-module-mark"
blocked-by: null
---

## Context

RFC § Design 3 and 3b. `rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts:155`,
`rb_mod_define_method`, `vendor/ruby/v3.3.11/proc.c:2325`) takes a class
receiver only and writes one prototype.

## Acceptance criteria

- [ ] A plain-object-module arm: defines `mid` on the module object.
- [ ] For a reopenable module, defines `mid` on every live recorded prototype unless it has its own `mid` other than the module's previous copy.
- [ ] `super` seated with `rbSeatSuper`; dead refs pruned; `rbClearMethodCache()` once per call.
- [ ] § 3b: `include(mod, other)` with `mod` reopenable writes `other`'s instance methods to `mod`'s live recorded prototypes with the same guard and seating, skipping an includer whose ancestry already holds `other` (`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1189-1215`); `isModuleIncluded(includer, other)` is then true.
- [ ] Tests: own method kept, previous module copy replaced, GC'd includer pruned, later include copies the new member, a later `include` into the module reaches an existing includer.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/ruby-compat/test/include.test.ts packages/ruby-compat/test/method.trails.test.ts
```
