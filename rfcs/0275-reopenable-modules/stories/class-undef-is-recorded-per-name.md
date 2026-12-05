---
title: "class-undef-is-recorded-per-name"
status: in-progress
updated: 2026-12-05
rfc: "0275-reopenable-modules"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11133
claim: "2026-12-05T03:56:01Z"
assignee: "class-undef-is-recorded-per-name"
blocked-by: null
closed-reason: null
---

## Context

`rbModUndefMethod`'s class arm (`packages/ruby-compat/lib/object.ts`, `UNDEF_METHOD_TABLES.add(proto)`) still marks a class prototype's whole table, and `rbMethodEntry` reads that set for any own `undefined` data member. Once one name is undefined on a class, an unrelated own `x: undefined` data member on the same prototype reads as undefined too. Ruby's `rb_undef` adds a single `VM_METHOD_TYPE_UNDEF` entry for `id` (`vendor/ruby/v3.3.11/vm_method.c:1900-1923`, add at `:1922`). trails#11131 made the plain-module arm per name with `UNDEF_METHOD_NAMES`. This story does the same for the class arm.

## Acceptance criteria

- [ ] The class arm of `rbModUndefMethod` records the name in `UNDEF_METHOD_NAMES` for the prototype instead of adding the prototype to `UNDEF_METHOD_TABLES`.
- [ ] A ruby-compat test: a class that undefines `b` and holds an unrelated own `x: undefined` data member still answers `x` as a reader.
